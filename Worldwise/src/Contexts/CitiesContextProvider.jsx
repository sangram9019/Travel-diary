import React, { createContext, useContext, useEffect, useReducer,  } from 'react';
const citiescontext = createContext();

const initialstate ={
  cities:[],
  isLoading:false,
  currentCity:{},
  error:""
};


function reducer(state,action) {

  switch (action.type) {
    case "loading":
      return {
        ...state,
        isLoading:true
      }
    case "cities/loaded":
      return{
        ...state,
         isLoading:false,
         cities:action.payload
      }
    case "city/loaded":
      return{
        ...state,isLoading:false,currentCity:action.payload
      }

    case "city/created":
      return{
        ...state, 
        isLoading:false,
        cities:[...state.cities,action.payload],
        currentCity:action.payload

      }
    case "city/deleted":
      return{
        ...state,isLoading:false,cities:state.cities.filter(city=>city.id !== action.payload)
        , currentCity:{}
      }
    case "rejected":
      return {
        ...state,
        isLoading:false,
        error:action.payload
      }

  
    default: throw new Error("Unknow action type");
  }
  
}

const CitiesContextProvider = ({ children }) => {
  const[{cities,isLoading,currentCity},dispatch]= useReducer(reducer,initialstate)
  // const [cities, setcities] = useState([]);
  // const [isLoading, setisLoading] = useState(false);
  // const[currentCity,setcurrentCity] = useState({})
  const BASE_URL = "http://localhost:8000"

  useEffect(function () {
    async function FetchCities() {

      dispatch({type:"loading"});
      try {
        
        const res = await fetch(`${BASE_URL}/cities`)
        const data = await res.json();
        // setcities(data)
        dispatch(
          {
          type:"cities/loaded",
           payload:data})
      } catch{
        // console.error("Failed to fetch data ", error)
        dispatch({
          type:"rejected",
          payload:"Some thing went wrong while fetching data"}
        )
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



  dispatch({type:"loading"})
    try {
        
        const res = await fetch(`${BASE_URL}/cities/${id}`)
        const data = await res.json();
        // setcurrentCity(data)
        dispatch({type:"city/loaded",payload:data})
      } catch {
        dispatch({type:"rejected",payload:"Something went wrong when fetching city data"})
      }
      
  }
 async function createcity(newcity) {
    
  dispatch({type:"loading"})
  try {
        
        const res = await fetch(`${BASE_URL}/cities`,{
          method:"POST",
          body:JSON.stringify(newcity),
          headers:{
            "Content-Type":"Application/Json",
          },
        });
        const data = await res.json();
        // console.log(data);
        // setcities((cities)=>[...cities,data])
        dispatch({type:"city/created",payload:data})
        
      } catch  {
        // console.error("Failed to fetch data ", error)
        dispatch({type:"rejected",payload:"Somethign went wrong when creating the city"});
      }
     
  }
 async function deleteCity(id) {
    
  dispatch({type:"loading"})
  try {
        // setisLoading(true)
        const res = await fetch(`${BASE_URL}/cities/${id}`,{
          method:"DELETE",
        });
        await res.json();
        // console.log(data);
        // setcities((cities)=>cities.filter(city=>city.id !== id));
        dispatch({type:"city/deleted",payload:id})
        
      } catch{
        dispatch({type:"rejected",payload:"Error wile deleting the city"})
      }
      
  }



  return (
    <citiescontext.Provider value={{
      cities,
      
      isLoading,
      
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