import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:'user',
    initialState:{
        userData:null,
        isLoading:true
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData = action.payload
        },
        setIsLoading:(state,action) => {
            state.isLoading = action.payload
        }
    }
})

export const {setUserData, setIsLoading} = userSlice.actions
export default userSlice.reducer