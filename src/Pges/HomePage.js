import { useSelector } from "react-redux"
import MyTitle from "../Component/myTitle"

    function Home(){
        const myLang = useSelector((state) => state.myLangReducer.language)
        return(
            <>
            <MyTitle head="Home Page"></MyTitle>
            <h1>My current language is : {myLang} </h1>
            </>
        )
    }
    export default Home