import { useState } from "react";
import MyTitle from "../Component/myTitle";

   

    function Registration(){   
    // const [name, setName] = useState("Amna")
    // const [email, setEmail] = useState("AmnaA@yahoo.com")
    // const [user, setUsername] = useState("Amna Asharf")
    // const [password , setPassword] = useState("")
    // const [confirm, serConfirm] = useState("")
    const [FormData, setFormData]= useState({
        name: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: ""
            })
    const [errors, setErrors] = useState({
        nameErr: "",
        emailErr: "",
        userErr: "",
        passwordErr: "",
        confirmPasswordErr: ""
    })

    const handleForm = (e)=>{
        //console.log(e.target)
        const{name, value} =e.target
        //update to value input
        setFormData({
            ...FormData,
            [name]: value
        });
        //else if
        if(name === "name"){
            setErrors({
                ...errors,
                nameErr:
                value.trim() === ""
                ?"Name is required"
                :value.length<3
                ?"Name is invalid"
                :""
            });
        }else if(name === "email"){
            const emailReex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            setErrors({
                ...errors,
                emailErr:
                value.trim() === ""
                ?"Email is required"
                : !emailReex.test(value)
                ? "Email is invalid"
                : ""
            });
        }else if (name === "username"){
            setErrors({
                ...errors,
                userErr:
                value.trim() === ""
                ?"Username is required"
                :value.includes(" ")
                ?"Username must not contain spaces"
                : ""
            });
        }else if(name === "password"){
            const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
            setErrors({
                ...errors,
                passwordErr:
                value.trim() === ""
                ?"Password is required"
                :!passRegex.test(value)
                ?"Password too weak"
                : ""
            });
        }else if(name === "confirmPassword"){
            setErrors({
                ...errors,
                confirmPasswordErr:
                value !== FormData.password ? "Passwords do not match" : ""
            })
        }
    }
        return(
            <>
            <MyTitle head= "Registration" />
            <form>
        <div className="form-group">
        <label htmlFor="exampleInputEmail1" className="form-lable">name</label>
        <input type="text" 
        className={`form-control ${errors.nameErr && "border-danger"} `} 
        value={FormData.name}
        onChange={(e) => handleForm(e)}
        name="name"
        />
        <p className="text-danger"> {errors.nameErr} </p>
        </div>

        <div className="form-group">
        <label htmlFor="exampleInputEmail1" >Email address</label>
        <input type="text" 
        className={`form-control ${errors.emailErr && "border-danger"} `}
        value={FormData.email}
        onChange={(e) => handleForm(e)}
        name="email"
        />
        <p className="text-danger"> {errors.emailErr} </p>
        </div>

        <div className="form-group">
        <label htmlFor="exampleInputEmail1" className="form-lable">User name</label>
        <input type="text"
        className={`form-control ${errors.userErr && "border-danger"} `}
        value={FormData.username}
        onChange={(e) => handleForm(e)}
        name="username"
        />
        <p className="text-danger"> {errors.userErr} </p>
        </div>

    <div className="form-group">
        <label htmlFor="exampleInputPassword1">Password</label>
        <input type="password" 
        className={`form-control ${errors.passwordErr && "border-danger"} `}
        value={FormData.password} 
        onChange={(e) => handleForm(e)}
        name="password"
       />
       <p className="text-danger"> {errors.passwordErr} </p>
    </div>

    <div className="form-group">
        <label htmlFor="exampleInputConfirmPassword">Confirm password</label>
        <input type="password" 
        className={`form-control ${errors.confirmPasswordErr && "border-danger"} `}
        value={FormData.confirmPassword}
        onChange={(e) => handleForm(e)}
        name="confirmPassword" 
        />
        <p className="text-danger"> {errors.confirmPasswordErr} </p>
    </div>

    <div className="form-group form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
        <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
    </div>

    <button
     disabled = {errors.nameErr || 
                errors.emailErr ||
                errors.userErr || 
                errors.passwordErr ||
                errors.confirmPasswordErr}    
     type="submit" 
     className="btn btn-success">Register</button>
    </form>
            </>
        )
    }
    export default Registration
    // 1234567890123456789amnaamna!@#$!@#$!@#$ASDASD