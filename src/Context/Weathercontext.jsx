import { createContext, useContext, useState } from "react";
const Weathercontext = createContext(null);

// now we can create a custom hook by which we can actually implement usecontext hook
// so here we will create a custom hook 

export const useWeather = () => {
    return useContext(Weathercontext);
}

// now we will create the states which will be there in the global state 
// by which any child inside the provider can access them

// 1. first create the context using createcontext
// 2. create a custom hook for the usecontext hook
// 3. create the provider for the context api and then wrap the whole app.jsx in Main.jsx 


export const WeatherProvider = (props) => {

    const [text, settext] = useState("Kolkata")
    const [city, setcity] = useState("Kolkata")
    const [forearr, setforearr] = useState([])
    const [load, setload] = useState(true)

    return (
        <Weathercontext.Provider value={{ text, settext, city, setcity, forearr, setforearr,load,setload }}>
            {props.children}
        </Weathercontext.Provider>
    )
}