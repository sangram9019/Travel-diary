import React, { createContext, useContext, useState, useEffect,  } from 'react';
const citiescontext = createContext();




const CitiesContextProvider = ({ children }) => {
  const [cities, setcities] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const[currentCity,setcurrentCity] = useState({})
  const BASE_URL = "http://localhost:8000"

  useEffect(function () {
    async function FetchCities() {
      try {
        setisLoading(true)
        const res = await fetch(`${BASE_URL}/cities`)
        const data = await res.json();
        setcities(data)
      } catch (error) {
        console.error("Failed to fetch data ", error)
      }
      finally {
        setisLoading(false)
      }

    }
    FetchCities()
  }, []);

//  async function getcity(id)
// const getcity= useCallback(async (id)=> {
//     try {
//         setisLoading(true)
//         const res = await fetch(`${BASE_URL}/cities/${id}`)
//         const data = await res.json();
//         setcurrentCity(data)
//       } catch (error) {
//         console.error("Failed to fetch data ", error)
//       }
//       finally {
//         setisLoading(false)
//       }
//   },[]
// )
 async function getcity(id) {
    try {
        setisLoading(true)
        const res = await fetch(`${BASE_URL}/cities/${id}`)
        const data = await res.json();
        setcurrentCity(data)
      } catch (error) {
        console.error("Failed to fetch data ", error)
      }
      finally {
        setisLoading(false)
      }
  }
 async function createcity(newcity) {
    try {
        setisLoading(true)
        const res = await fetch(`${BASE_URL}/cities`,{
          method:"POST",
          body:JSON.stringify(newcity),
          headers:{
            "Content-Type":"Application/Json",
          },
        });
        const data = await res.json();
        // console.log(data);
        setcities((cities)=>[...cities,data])
        
      } catch (error) {
        console.error("Failed to fetch data ", error)
      }
      finally {
        setisLoading(false)
      }
  }
 async function deleteCity(id) {
    try {
        setisLoading(true)
        const res = await fetch(`${BASE_URL}/cities/${id}`,{
          method:"DELETE",
        });
        await res.json();
        // console.log(data);
        setcities((cities)=>cities.filter(city=>city.id !== id));
        
      } catch{
        alert("Error while deleteing the city")
      }
      finally {
        setisLoading(false)
      }
  }



  return (
    <citiescontext.Provider value={{
      cities,
      setcities,
      isLoading,
      setisLoading,
      currentCity,
      getcity,
      createcity,
      deleteCity

    }}>
      {children}
    </citiescontext.Provider>
  )
}
function useCities(){
  const context= useContext(citiescontext);
  if (context === undefined)  throw new Error("Context is not loaded");

  return context
    
  
}

export { CitiesContextProvider , useCities}