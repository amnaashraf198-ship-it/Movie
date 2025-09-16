import { useDispatch, useSelector} from 'react-redux';
import {changeLanguage} from "../Redux/Action/Lang"

import { Link } from "react-router-dom/cjs/react-router-dom.min"
import { changeTheme } from '../Redux/Action/Themes';
    function NavBar(){

        const myLang = useSelector((state) => state.myLangReducer.language)
        const MyTheme = useSelector ((state) => state.myThemeReducer.theme)
        const dispatch = useDispatch()
        const handelLang = () => {
            dispatch(changeLanguage(myLang == "EN" ? "AR" : "EN"))
        }
        const handelTheme = () => {
            dispatch(changeTheme(MyTheme == "light" ? "dark" : "light"))
        }
        
        return(
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
            <Link className="navbar-brand text-success text-decoration-none" to="#">Movie</Link>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
                <li className="nav-item me-3">
                <Link className="nav-Link active text-success text-decoration-none" aria-current="page" to="/favorites">Favorites</Link>
                </li>
                <li className="nav-item me-3">
                <Link className="nav-Link active text-success text-decoration-none" to="/form">Login</Link>
                </li>
                <li className="nav-item me-3">
                <Link className="nav-Link active text-success text-decoration-none" to="/register">Registeration</Link>
                </li>
                <li className="nav-item me-3">
                <Link className="nav-Link active text-success text-decoration-none" to="/list">MoviesList</Link>
                </li>
                <li className="nav-item me-3">
                <button className="btn btn-info" onClick={()=>handelLang()}>
                   { myLang}
                </button>
                </li>
                <li className="nav-item me-3">
                <button className="btn btn-danger" onClick={() => handelTheme()} >
                   {MyTheme}
                </button>
                </li>
            </ul>
            </div>
        </div>
        </nav>
        )
    }
    export default NavBar