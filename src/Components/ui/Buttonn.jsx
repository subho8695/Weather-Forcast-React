import React from 'react'
import { useWeather } from '../../Context/Weathercontext'
import { fetchWeather } from '../Apicall'
import { useQuery ,useQueryClient,useMutation} from '@tanstack/react-query'
import { useEffect } from 'react'
const Buttonn = () => {

    const { setforearr, setcity, text,setload } = useWeather()
    const getdata = async () => {
        // const dataa = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=e48e6f81cf0f48ea831102532252107&q=${text}&days=10&aqi=no&alerts=no`)
        // const now = await dataa.json()
        // setforearr(now.forecast.forecastday)
        // setcity(now.location.name)
    }
    const queryclient = useQueryClient();
    // const weathermutation = useMutation()
    const { data,refetch,isLoading} = useQuery({
        queryKey: ['forecasts'], queryFn: () => fetchWeather(text),
        enabled:false
    });
    // console.log(data);

    useEffect(() => {
        if (data) {
            setforearr(data.forecast.forecastday);
            setcity(data.location.name)
        }
    }, [data])

    // console.log(data);
    // if (!isLoading) {
    //     console.log("hey");
    //     setforearr(data.forecast.forecastday);
    //     setcity(data.location.name)
    // }
    const handleapi = () => {
        const val = text;
        console.log(val);
        getdata();
        setload(true);
        refetch();

    }
    if(!isLoading){
        setload(false)
    }
    return (
        <div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer" onClick={handleapi}>
                Search
            </button>
        </div>
    )
}

export default Buttonn