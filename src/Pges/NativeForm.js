    import { useState } from "react";
    import MyTitle from "../Component/myTitle";
import { useHistory, useLocation, useRouteMatch } from "react-router-dom/cjs/react-router-dom.min";

    function NativeForm(props){
        //console.log(props)
        //hooks for function component

        const history = useHistory()
        console.log(history)

        const location = useLocation()
        console.log(location)

        const match = useRouteMatch()
        console.log(match)

        // const params = useParams()
        // console.log(params)

        //const var
        const [name, setName] = useState("ِAmna")
        const [email, setEmail] = useState("Amna@yahoo.com")
        const [errors, setErrors] = useState({
            nameErr : "",
            emailErr:""
        })

        const handleForm = (e)=> {
            //console.log(e.target)
            if(e.target.name === "Username"){
                setName(e.target.value)
                e.target.value.length === 0 ? setErrors({
                    ...errors,
                    nameErr:"Name is required"
                }): e.target.value.length < 3 ? setErrors({
                        ...errors,
                        nameErr:"Name is invalid"
                    }):setErrors({
                        ...errors,
                        nameErr:""
                    })
                //console.log(errors)
            }else{
                setEmail(e.target.value)
                e.target.value.length === 0 ? setErrors({
                    ...errors,
                    emailErr:"Email is required"
                }) :e.target.value.length < 10 ? setErrors({
                    ...errors,
                    emailErr:"Email is invalid"
                })
                :setErrors({
                    ...errors,
                    emailErr:""
                })
            }
        }
         const handleSubmit = (e) =>{
            e.preventDefault()
            history.push("/")
           }
        return(
            <>
            <MyTitle head=" Login "/>
             <form onSubmit={(e)=> handleSubmit(e)}>
            <div className="mb-3">
                <label htmlFor="exampleInputEmail1" className="form-label">Username</label>
                <input type="text"
                 className={`form-control ${errors.nameErr &&  "border-danger"}`}
                 value={name}
                 onChange={(e) => handleForm(e)}
                 name="Username"/>
                 <p className="text-danger"> {errors.nameErr} </p>
           </div>
            <div className="mb-3">
                <label htmlFor="exampleInputPassword1" className="form-label">Email</label>
                <input type="text" 
                className={`form-control ${errors.emailErr && "border-danger"}`}
                value={email}
                onChange={(e) => handleForm(e)}
                name="Email"/>
                <p className="text-danger"> {errors.emailErr} </p>
            </div>
            <button 
            disabled = {errors.nameErr || errors.emailErr}
            type="submit" 
            className="btn btn-info">Submit</button>
            </form>
            </>
        )
    }
    export default NativeForm