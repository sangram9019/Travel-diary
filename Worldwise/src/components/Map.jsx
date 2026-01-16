import React, { useEffect, useState } from 'react'
import styles from './Map.module.css'
import 'leaflet/dist/leaflet.css';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvent, useMapEvents } from 'react-leaflet';
import { useCities } from '../Contexts/CitiesContextProvider';
import Button from './Button';
import { useGeolocation } from '../hooks/useGeolocation';
import { useUrlPosition } from '../hooks/useUrlPosition';
export const Map = () => {
  

  
  const [mapPosition,setmapposition]= useState([18.5246,73.8786]);
  const{isLoading:isLoadingPosition,position:geolocationPosition,getPosition}=useGeolocation();
  
  
  const[lat,lng]= useUrlPosition();
  
  useEffect(function(){
    if(lat && lng) setmapposition([lat, lng]);
  }, [lat, lng]);

  useEffect(function() {
    if (geolocationPosition) {
      setmapposition([geolocationPosition.lat, geolocationPosition.lng]);
    }
  }, [geolocationPosition]);



const{cities}=useCities();



  return (
    <div className={styles.mapContainer} >
      {!geolocationPosition && <Button type="position" onClick={getPosition}>
        {isLoadingPosition ? "Loading":"use your position"}
      </Button>}

    <MapContainer center={mapPosition} zoom={8} scrollWheelZoom={true} className={styles.map} >
      <ChangeCenter position={mapPosition} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
      />
    {cities.map((city)=>(<Marker position={[city.position.lat,city.position.lng]} key={city.id} >
      <Popup>
        A pretty CSS3 popup. <br /> Easily customizable.
      </Popup>
    </Marker>))}
    <ChangeCenter position={mapPosition}/>
    <Detectclikc/>
  </MapContainer>
      </div>
  )
}

function ChangeCenter({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}

function Detectclikc() {
const Navigate =useNavigate();
  useMapEvents({
    click:(e)=> Navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
  })
  
}