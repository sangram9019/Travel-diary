import React from 'react'
import styles from './Map.module.css'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
export const Map = () => {

 const [SearchParams,setSearchParams]= useSearchParams();
// returns a function
 const Navigate =useNavigate();
 const lat = SearchParams.get('lat');
 const lng = SearchParams.get('lng');
  return (
    <div className={styles.mapContainer} onClick={()=>{
      Navigate('form')
    }}>
      <h1>Map</h1>
      <h2>Position: {lat}</h2>
      <h2>Position:{lng}</h2>
    </div>
  )
}
