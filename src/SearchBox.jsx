import TextField from '@mui/material/TextField';
import './SearchBox.css'
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox ({updateInfo}) {
  let [city,setCity] = useState("");
  let [error,setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "6a886de07a2904a65edb752b3429aacb";

  let getWeatherInfo = async () => {
    try{
       let response =  await fetch (
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
          throw new Error("City not found");
      }

    
    let jsonResponse = await response.json();
    
    let result = {
      city : city, 
      temp : jsonResponse.main.temp,
      tempMin : jsonResponse.main.temp_min,
      tempMax : jsonResponse.main.temp_max,
      humidity : jsonResponse.main.humidity,
      feelsLike : jsonResponse.main.feels_like,
      weather : jsonResponse.weather[0].description,
    };
    console.log(result);
    return result;
    } catch(err){
      throw err;
    }
   
  };
 
  

  let handleChange = (evt) => {
         setCity(evt.target.value);
         
  }

  let handleSubmit = async (evt) => {
    try{
        evt.preventDefault();
         console.log(city);
         setCity("");
         let newInfo = await getWeatherInfo();
         updateInfo(newInfo);
         setError(false);
    } catch(err){
      setError(true);
    }
        
  };
    return ( 
        <div className="SearchBox">
      <h3><label htmlFor='city'>Search for the Weather</label></h3>
      <form onSubmit={handleSubmit}>
        <TextField onChange={handleChange} id="city" label="City Name" variant="outlined" value={city} required />
        <br></br><br></br>
         <Button  variant="contained" type="submit">Search</Button>
         {error && <p style={{color : "red"}}>No such place exits!</p>}
      </form>
    </div>
    )
}