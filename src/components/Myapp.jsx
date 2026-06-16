import React, { useState } from 'react'
import cloud from "../images/Cloud.png"
import rain from "../images/Rain.png"
import clear from "../images/Clear.png"
import err from "../images/Error.png"
import mist from "../images/Mist.png"

const Myapp = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState()
  const [error, setError] = useState()

  const API_KEY = "e29825b6f19724cb2b07d06aacf90dfe"
  const API_URL =  "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}"

  const handleInput = (e) => {
     setSearch(e.target.value)
     console.log(e.target.value)
    }
     const myFun = async () => {
      const get = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`);
      const jsonData = await get.json();
      console.log(jsonData);
      setData(jsonData);

      if(search === ""){
        alert("Please enter city,country name")
        setError("Please enter Name")
      }
       else if(jsonData.cod === "404"){
        setError("Please enter valid Name !")
      }else{
        setError("")
      }
      setSearch("")
     }
     
  
  return (
    <>
    <div className='container'>
        <div className='inputs'>
            <input type="text" placeholder='Enter city,country name'value={search} onChange={handleInput} />
            <button onClick={myFun}><i class="fa-solid fa-magnifying-glass"></i></button>
        </div>

        <div>
          {
            error ?
            <div className='errorPage'>
              <p>{error}</p>
              <img src={err} />
            </div> : ""
          }
          {
            data && data.weather ? 
            <div className='weathers'>
              <h2 className='cityName'>{data.name}</h2>
              <img src={data.weather[0].main == "Clouds" ? cloud : ""}/>
              <img src={data.weather[0].main == "Rain" ? rain : ""}/>
              <img src={data.weather[0].main == "Clear" ? clear : ""}/>
              <img src={data.weather[0].main == "Mist" ? mist : ""}/>
              <img src={data.weather[0].main == "Haze" ? cloud : ""}/>
              
              <h2 className='temperature'>{Math.trunc(data.main.temp)}°C</h2>
              <p className='climate'>{data.weather[0].description}</p>
            </div> : ""
          }
        </div>
      
    </div>
    </>
  )
}

export default Myapp
