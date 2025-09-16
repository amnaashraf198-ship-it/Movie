    import { combineReducers } from "redux"
    import languageReducer from "./LangReducer"
    import ThemeReducer from "./ThemeReducer"
    import MoviesReducer from "./MoviesReducer"


   
   
   export default combineReducers({
    myLangReducer : languageReducer ,
    myThemeReducer : ThemeReducer,
    myMoviesReducer : MoviesReducer
    })