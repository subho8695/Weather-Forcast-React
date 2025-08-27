import React from 'react'
import { useWeather } from '../Context/Weathercontext'
import cloud from "/src/assets/cloud.png"
import windd from "/src/assets/wind.png"
import humi from "/src/assets/humidity.png"
const Forecastday = () => {
    let x=true;
    const { forearr ,load,setload} = useWeather()
    return (
        <div className='main-card grid grid-cols-3 '>
            {
                load === true ? <p>Loading.....</p> :
                forearr.map((val, index) => {
                    return <div key={index} className='flex flex-col items-center p-10'>
                        <div className="img mt-10" >
                            <img
                                src={cloud}
                                className="mt-5 w-[70px] "
                                alt={cloud}
                            />
                        </div>

                        <div className='flex flex-col items-center mt-5 '>
                            <p className='text-2xl font-bold'>{val.date}</p>
                        </div>

                        <div className='flex flex-col items-center mt-3  pr-5'>
                            <p className='text-2xl font-bold'>Temperature-{val.day.avgtemp_c}</p>
                        </div>

                        <div className='flex gap-4 items-center mt-0 pt-5 pr-3'>
                            <img src={humi} alt="" className='w-[35px]' />
                            <p className='text-2xl font-bold'>Humidity-{val.day.avghumidity}</p>
                        </div>

                        <div className='flex gap-4 items-center mt-0 pt-5 pr-8'>
                            <img src={windd} alt="" className='w-[35px]' />
                            <p className='text-2xl font-bold'>Wind-{val.day.maxwind_kph}</p>
                        </div>
                    </div>
                })
                
                
            }
             
        </div>
    )
}


export default Forecastday