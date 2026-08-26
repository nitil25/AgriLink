import {useDispatch} from 'react-redux'
import { serverUrl } from '../App'
import axios from 'axios'
import { useCallback } from 'react'
import { setIsLoading, setUserData } from '../redux/userSlice'

function useAuth(){
    const dispatch = useDispatch()

    const getMe = useCallback( async ()=>{
        try {
            const response = await axios.get(`${serverUrl}/api/auth/current-user`,{withCredentials:true})
            dispatch(setUserData(response.data.user))
        } catch (error) {
            console.log(`Get me error : ${error}`)
        }finally{
            dispatch(setIsLoading(false))
        }
    },[dispatch])
    return {getMe}
}

export default useAuth

