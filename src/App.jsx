import React from 'react'
import { useState } from 'react'
import Input from './Components/ui/Input'
import Buttonn from './Components/ui/Buttonn'
import { useWeather } from './Context/Weathercontext'
import Forecastday from './Components/Forecastday'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './features/counter/Counterslice'
function App() {
  const { city, text ,setforearr,setcity} = useWeather()
  const getdata = async () => {
    const data = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=e48e6f81cf0f48ea831102532252107&q=${text}&days=10&aqi=no&alerts=no`)
    const now = await data.json()
    setforearr(now.forecast.forecastday)
    setcity(now.location.name)
  }
  useEffect(() => {
    getdata()
  }, [])

  // const dispatch = useDispatch()
  // const count = useSelector((state)=>state.counter.value)
  // const inc = ()=>{
  //   dispatch(increment())
  // }
  // const dec = ()=>{
  //    dispatch(decrement())
  // }
  // const res = ()=>{
  //    dispatch(reset())
  // }
  return (
    <div className="flex flex-col justify-center items-center">

      <div className="mt-10 p-10 rounded-md bg-gradient-to-r from-teal-400 to-yellow-200 shadow-2xl">
        <div className='flex gap-5 justify-center'>
          <Input />
          <div className="btn">
            <Buttonn />
          </div>
        </div>
        <div className='flex flex-col items-center mt-15 pr-20'>
          <p className='text-4xl font-bold'>{city}</p>
        </div>
        <Forecastday />
      </div>
{/* 

      This is the redux toolkit Practice
      <button className='text-white bg-black p-2 rounded-2xl cursor-pointer' onClick={inc}>Inc</button>
      <h3>{count}</h3>
      <button className='text-white bg-black p-2 rounded-2xl cursor-pointer'onClick={dec}>dec</button>
      <button className='text-white bg-black p-2 rounded-2xl cursor-pointer'onClick={res}>reset</button> */}
    </div>
  )
}

export default App
