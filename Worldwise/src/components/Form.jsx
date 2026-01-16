import { useEffect, useState } from "react";

import styles from "./Form.module.css";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import { useUrlPosition } from "../hooks/useUrlPosition";
import Message from './Message';
import Spinner from './Spinner';
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import { useCities } from "../Contexts/CitiesContextProvider";
// export function convertToEmoji(countryCode) {
//   const codePoints = countryCode
//     .toUpperCase()
//     .split("")
//     .map((char) => 127397 + char.charCodeAt());
//   return String.fromCodePoint(...codePoints);
// }

function Form() {
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const[isloadingGeocoding, setIsLoadingGeocoding] = useState(false);
  const navigate = useNavigate();
  const[geocodingerror,setgeocodingerror]=useState("");

  const[lat,lng]=useUrlPosition();
// const BASE_URL="https://api.bigdatacloud.net/data/reverse-geocode-client`"
// not using this api beacuse its limit is exceeded

const{createcity,isLoading}=useCities();
  useEffect(function(){


    if (!lat && !lng) return;
    async function reverseGeocode(){
      try {
        setIsLoadingGeocoding(true);
        setgeocodingerror("")
      const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
          {
            headers: {
              'User-Agent': 'MyReactApp/1.0' 
            }
          }
        );
        setgeocodingerror("");
      const data = await res.json();
      // if (!data.country_code) {
      //   throw new Error("This doesn't seems like contry please click somewhere else 😊");
        
      // }
      console.log(data);
      setCityName(data.address.city|| data.address.town ||data.address.county||data.address.state||"");
      setCountry(data.address.country)
      

    } catch (error) {
      setgeocodingerror(error.message+"try again")

      console.error("something went wrong ",error.message);
      
    }
    finally{
      setIsLoadingGeocoding(false)
    }

    }
    reverseGeocode();
  },[lat,lng]);

// This is to handle the form submission upon submission of form here we create a new city object
// basically we are call the function createcity from the context 
  async function handlesubmit(e) {
    e.preventDefault();
    if(!cityName || !date) return;

    const newcity={
      cityName,
      country,
      date,
      notes,
      position:{lat,lng}
    }
    console.log(newcity);

    // here to make use of await i used the async function because i wanted to create some delay kind of thing becasue 
    // the navigate will be executed as soon the createcity function executes 
    await createcity(newcity);
    navigate("/app/cities");
  }
if(!lat && !lng) return <Message message="Start by clicking somewhere"/>
  if(isloadingGeocoding) return <Spinner/>
  if (geocodingerror) return <Message message={geocodingerror}/>

  return (
    <form className={`${styles.form} ${isLoading? styles.loading:""}`} onSubmit={handlesubmit}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />
        {/* <span className={styles.flag}>{emoji}</span> */}
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        {/* <input
          // id="date"
          // onChange={(e) => setDate(e.target.value)}
          // value={date}
        /> */}

        <DatePicker
        id="date"
         onChange={date=>setDate(date)}
         selected={date} dateFormat='dd/MM/yyyy'
         />
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        {/* <button>Add</button>
        <button>&larr; Back</button> */}
        <Button type='primary'>Add</Button>
        <BackButton/>
      </div>
    </form>
  );
}

export default Form;
