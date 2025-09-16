import { type } from "@testing-library/user-event/dist/type";

    const INITIAL_STATE = {
        language: "EN"
    }
   
   export default function languageReducer(state =INITIAL_STATE, action ){
        switch(action. type){
            case "CHANGE_LANGUAGE":
                return{
                    ...state,
                    language: action.payload
                }
           
                default:
                    return state
        }
   }