import { createSlice } from "@reduxjs/toolkit";
export const Counterslice = createSlice({
    name:'counter',
    initialState:{
        value:0
    },
    reducers:{
        increment:state =>{
            // here we have to determine what things do we have to change in the state 
            state.value += 1;
        },
        decrement:state =>{
            state.value -= 1;
        },
        reset:state=>{
            state.value = 0
        },
    }
})

export const {increment,decrement,reset} = Counterslice.actions
export default Counterslice.reducer