import styles from "./Homepage.module.css";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import Navbar from "../Navbar/Navbar";
import Error from "../Error/Error";


function Homepage() {

    const { user, setUser } = useOutletContext();
    const [text, setText] = useState('');
    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();
    useEffect(() => {
            if (!user) {
                navigate("/", { replace: true })
            };
        }, [user, navigate]);

    async function newPost(e) {
        e.preventDefault();
        const postObj = { text };
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/post/new`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(postObj)
        })

        const data = await res.json();
        console.log(data)

        if (data.msg) {
            console.log(data.msg);
            navigate('/');
        } else {
            setErrors(data.errors.map((error) => error.msg));
        }


        } catch(error) {
            console.log(error)
        }
    }

    return(
        <div className={styles.homepageContainer}>
            <Navbar />
            <div className={styles.timelineContainer}>
                <div className={styles.postFormContainer}>
                    <form className={styles.postForm} onSubmit={newPost}>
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