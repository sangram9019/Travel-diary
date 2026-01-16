import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import { BrowserRouter, Routes, Route, Navigate, } from 'react-router-dom'
import Product from './pages/Product'
import Homepage from './pages/Homepage'
import Pricing from './pages/Pricing'
import Pagenotfound from './pages/PagenotFound'
import Login from './pages/Login'
import AppLayout from './pages/AppLayout'
import CityList from './components/CityList'
import CountryList from './components/CountryList'
import City from './components/City'
import Form from './components/Form'
function App() {
  const[cities,setcities]=useState([]);
  const[isLoading,setisLoading]=useState(false);
const BASE_URL = "http://localhost:8000"

  useEffect(function(){
   async function FetchCities() {
    try {
      setisLoading(true)
      const res =await fetch(`${BASE_URL}/cities`)
    const data = await res.json();
    setcities(data)
    } catch (error) {
      console.error("Failed to fetch data ",error)
    }
    finally{
      setisLoading(false)
    }

   }
   FetchCities()
  },[])

  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Homepage />} /> */}
        {/* when we use index it is the default child route  */}
        <Route index element={<Homepage />} />
        <Route path="/product" element={<Product />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/app' element={<AppLayout/>}>
        <Route index  element={<Navigate  replace to="cities" />} />
        <Route path='cities' element={<CityList cities={cities} isLoading={isLoading} />}/>
        <Route path='cities/:id' element={<City/>}/>
        <Route path='countries' element={<CountryList cities={cities} isLoading={isLoading}/>} />
        <Route path='form' element={<Form/>}/>
        </Route>
        <Route path='*' element={<Pagenotfound/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
