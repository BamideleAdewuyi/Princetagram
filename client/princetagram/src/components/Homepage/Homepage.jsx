import styles from "./Homepage.module.css";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import Navbar from "../Navbar/Navbar";
import Error from "../Error/Error";


function Homepage() {

    const { user, setUser } = useOutletContext();
    const { text, setText } = useState('');

    const navigate = useNavigate();
    useEffect(() => {
            if (!user) {
                navigate("/", { replace: true })
            };
        }, [user, navigate]);

    async function newPost(e) {
        e.preventDefault();
        
    }

    return(
        <div className={styles.homepageContainer}>
            <Navbar />
            <div className={styles.timelineContainer}>
                <div className={styles.postFormContainer}>
                    <form className={styles.postForm}>
                        <textarea className={styles.postFormTextArea} name= "post" placeholder="New post" type="text" value={ text } onChange={e => setText(e.target.value)}/>
                        <button className={styles.postFormButton} type="submit">Post</button>
                    </form>
                </div>
                <div className={styles.postsContainer}>

                </div>
            </div>
        </div>
    )
}

export default Homepage;