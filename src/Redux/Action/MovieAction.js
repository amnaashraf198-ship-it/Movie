import { type } from "@testing-library/user-event/dist/type"
import axios from "axios"

    export const getMoviesList = () => (dispatch) =>{
        return axios.get( `https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad&page=${page}`)
        .then((res) => 
        dispatch ({
            type:"GET_MOVIES",
            payload:res.data
        })
    )
        .catch((err) => console.log(err))
    }