
import './App.css';
import NativeForm from './Pges/NativeForm';
import Registration from './Pges/RegistrationForm'
import { BrowserRouter, Route, Switch } from 'react-router-dom/cjs/react-router-dom.min';
import Home from './Pges/HomePage';
import NotFound from './Pges/NotFound';
import NavBar from './Component/NavBar';
import MoviesList from './Pges/MoviesList';
import Favorites from './Pges/Favorites';
import ShowDetails from './Pges/ShowDetails';
import { useSelector } from 'react-redux';


function App() {
  const myCurrentLang =useSelector((state) => state.myLangReducer.language)
  const myCurrentTheme =useSelector((state) => state.myThemeReducer.theme)
  return (
    //dir= "rtl","ltr"
    <div 
    className={myCurrentTheme == "dark" ? "bg-light text-dark": "bg-dark text-light"}
    dir={myCurrentLang == "AR" ? "rtl" : "ltr"}>
        {/* <NativeForm></NativeForm>
        <Registration/> */}
        <BrowserRouter>
         <NavBar/>
        <Switch>
          <Route component={Home} path="/"exact/>
          <Route component={Registration} path="/register" exact/>
          <Route component={NativeForm} path="/form" exact/>
          <Route component={MoviesList} path="/list" exact/>
          <Route component={Favorites} path="/Favorites" exact />
          <Route component={ShowDetails} path="/details/:id" exact/>
        



          <Route component={NotFound} path="*" exact/>  
          </Switch>
        </BrowserRouter>
    </div>
  );
}

export default App;
