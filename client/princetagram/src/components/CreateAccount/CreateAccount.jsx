import styles from "./CreateAccount.module.css";
import { Style, Avatar } from '@dicebear/core';
import Error from "../Error/Error";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

function CreateAccount() {
    const [errors, setErrors] = useState([]);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [styles, setStyles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getStyles() {
            try {

                const res = await fetch(`${import.meta.env.VITE_API_PORT}/getAllStyles`);

                const data = await res.json();

                if (res.ok) {
                    setStyles(data.allStyles);
                    setIsLoading(false);
                } else {
                    setIsLoading(false);
                }

                
            } catch (error) {
                console.log(error);
            }
        }
        getStyles();
    }, []);

    if (!isLoading) {
        return(
        <div className={styles.createAccountContainer}>
            <form className={styles.createAccountForm}>
                <div className={styles.profilePictureSelectorContainer}>

                </div>
                <label htmlFor="username">Username</label>
                <input type="text" name="username" value={username} onChange={e => setUsername(e.target.value)}/>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)}/>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input type="password" name="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}/>
                <button type="submit">Create Account</button>
            </form>
            {errors.length > 0 && 
            <>
            <ul>
                {errors.map((error, index) => (
                        <li key={index}><Error error={error} /></li>
                    ))}
            </ul>
            </> }
        </div>
        )
    } else {
        return(
            <div className={styles.isLoadingContainer}>
                <h1 className={styles.isLoadingHeading}>Loading</h1>
            </div>
        )
    }
}

export default CreateAccount;