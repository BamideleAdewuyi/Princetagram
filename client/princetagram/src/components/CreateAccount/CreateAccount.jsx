import styles from "./CreateAccount.module.css";
import { Style, Avatar as DiceBearAvatar } from '@dicebear/core';
import lorelei from '@dicebear/styles/lorelei.json' with { type: 'json' };
import bottts from '@dicebear/styles/bottts.json' with { type: 'json' };
import constellation from '@dicebear/styles/constellation.json' with { type: 'json' };
import planets from '@dicebear/styles/planets.json' with { type: 'json' };
import patchwork from '@dicebear/styles/patchwork.json' with { type: 'json' };

import Avatar from "../Avatar/Avatar";
import Error from "../Error/Error";
import { useState } from "react";
import { useNavigate, Link } from "react-router";

function CreateAccount() {
    const [errors, setErrors] = useState([]);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [selectedAvatar, setSelectedAvatar] = useState(null);
    const allStyles = [lorelei, bottts, constellation, planets, patchwork];
    const allSeeds = ["1", "2", "3", "4", "5", "6"];
    const avatars = [];
    const navigate = useNavigate();

    allStyles.forEach(function(style){
        allSeeds.forEach(function(seed){
            const newStyle = new Style(style);
            const avatar = new DiceBearAvatar(newStyle, {
                seed: seed
            });
            const svg = avatar.toDataUri();
            avatars.push(svg);
        })
    });

    async function addUser(e) {
        e.preventDefault();
        const userObj = { selectedAvatar, username, password, confirmPassword };
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/user/new`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(userObj)
        })

        const data = await res.json();

        if (res.ok && data.msg) {
            alert(data.msg);
            navigate('/');
        } else {
            setErrors(data.errors.map((error) => error.msg));
        }

        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div className={styles.createAccountContainer}>
            <div className={styles.createAccountFormContainer}>
                <form className={styles.createAccountForm} onSubmit={addUser}>
                    <h1 className={styles.createAccountHeading}>Create Account</h1>
                    <div className={styles.avatarSelectorContainer}>
                        <h2 className={styles.avatarSelectorHeading}>Choose Avatar</h2>
                        <div className={styles.avatars}>
                            {avatars.map((avatar, index) => (
                                <Avatar key={index} src={avatar} handleClick={() => setSelectedAvatar(avatar)} className={styles.createAccountAvatarContainer} styling={{ outline: selectedAvatar == avatar && "1px solid white" }} />
                            ))}
                        </div>
                    </div>
                    <input placeholder="Username" className={styles.createAccountInput} type="text" name="username" value={username} onChange={e => setUsername(e.target.value)}/>
                    <input placeholder="Password" className={styles.createAccountInput} type="password" name="password" value={password} onChange={e => setPassword(e.target.value)}/>
                    <input placeholder="Confirm Password" className={styles.createAccountInput} type="password" name="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}/>
                    <button className={styles.createAccountButton} type="submit">Sign Up</button>
                </form>
                <p className={styles.alreadyHaveAccountMessage}>Already have an account? <Link className={styles.alreadyHaveAccountLink} to={"/"}>Log In</Link> </p>
                {errors.length > 0 && 
                <>
                <div className={styles.createAccountErrorsContainer}>
                    <ul>
                        {errors.map((error, index) => (
                                <li className={styles.createAccountError} key={index}><Error error={error} /></li>
                            ))}
                    </ul>
                </div>
                </> }
            </div>
        </div>
    )
}

export default CreateAccount;