import { useParams, useSearchParams } from "react-router-dom";
import styles from "./City.module.css";
import { useCities } from "../Contexts/CitiesContextProvider";
import Spinner from "./Spinner";
import { useEffect } from "react";
import BackButton from "./BackButton"; 

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  
const{id}=useParams()
  // TEMP DATA
  const{currentCity,getcity,isLoading}=useCities()


useEffect(function(){
  getcity(id)
},[id])  // if i add getcity in dependency array it will create infinite loop but for now
// now adding getcity in dependency array will not create infinite loop but as per the rule of hooks we should add all the variables used in useEffect in dependency array and functions used in useEffect in dependency array
// so if i add getcity in dependency array it will create infinite loop we can tackle this by using useCallback
// useCallback is a hook that returns a memoized callback function
// useCallback is used to prevent the creation of new function on every render


if(isLoading) return <Spinner/>

  return (

    <div className={styles.city}>
      <div className={styles.row}>
        <h6>{currentCity.cityName}</h6>
        <h3>
          {/* <span>{emoji}</span> {cityName} */}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {currentCity.cityName} on</h6>
        <p>{formatDate(currentCity.date || null)}</p>
      </div>

      {currentCity.notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{currentCity.notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${currentCity.cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {currentCity.cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        <BackButton/>
      </div>
    </div>
  );
}

export default City;
