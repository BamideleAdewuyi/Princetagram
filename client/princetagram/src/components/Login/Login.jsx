import styles from "./Login.module.css"
import { useState, useEffect } from "react"
import { useNavigate, useOutletContext, Link } from "react-router";
import Error from "../Error/Error";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();

    const { user, setUser } = useOutletContext();

    useEffect(() => {
        if (user) {
            navigate("/home", { replace: true })
        };
    }, [user, navigate]);

    async function logIn(e) {
        e.preventDefault();
        const logInObj = { username, password };
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/login`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(logInObj)
        })
        
        const data = await res.json()
        console.log("Parsed server response data");
        if (res.ok && data.user) {
            setUser(data.user);
            localStorage.setItem("token", data.token);
            navigate('/');
        } else {
            console.log("Login failed. Message: ", data.message);
            setErrors([data.message]);
        }
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div className={styles.logInContainer}>
            <div className={styles.logInFormContainer}>
                <img className={styles.princeSymbol} src="../src/assets/Icons/Symbol.png" alt="Prince Symbol" />
                <form onSubmit={logIn} className={styles.logInForm}>
                    <input className={styles.logInInput} placeholder="Username" type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                    <input className={styles.logInInput} placeholder="Password" type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <button className={styles.logInButton} type="submit">Log In</button>
                </form>
                {errors.length > 0 && 
                <>
                <ul>
                    {errors.map((error, index) => (
                            <li key={index}><Error error={error} /></li>
                        ))}
                </ul>
                </> }
                <div className={styles.createAccountLinkContainer}>
                        <Link className={styles.createAccountLink} to="/createAccount">Create Account</Link>
                </div>
            </div>
        </div>
    )
}

export default Login