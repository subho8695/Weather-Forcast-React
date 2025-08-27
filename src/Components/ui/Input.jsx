import React from 'react'

import { useState } from 'react';
import { useWeather } from '../../Context/Weathercontext';

const Input = () => {
    const handlechange = (e) => {
        settext(e.target.value);
        console.log(text);

    }

    const { text, settext } = useWeather()

    return (
        <div>
            <input type="text" placeholder="Enter The Location" className="border-black w-full border-2 p-2 rounded-md bg-[#ebfffc] text-[#626262] shadow-2xl" value={text} onChange={handlechange} />
        </div>
    )
}

export default Input