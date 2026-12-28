import styles from "./Homepage.module.css";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import PostPreview from "../PostPreview/PostPreview";
import Error from "../Error/Error";


function Homepage() {

    const { user, setUser } = useOutletContext();
    const [text, setText] = useState('');
    const [timeline, setTimeline] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState([]);
    const [refreshKey, setRefreshKey] = useState(false);

    
    useEffect(() => {
        async function getTimeline() {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/timeline`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                })

                const data = await res.json();
                
                if (res.ok) {
                    setTimeline(data.timeline);
                    setIsLoading(false);
                } else {
                    console.log("Timeline unavailable")
                    setIsLoading(false);
                }

            } catch (error) {
                console.log(error)
                setIsLoading(false);
            }
        }
        getTimeline()
    }, [refreshKey]);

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
            setText('');
            setErrors([]);
            setRefreshKey(prev => !prev);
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
                <div className={styles.errorsContainer}>
                    {errors.length > 0 &&
                    errors.map((error, index) => (
                        <Error key={index} error={error}/>
                    ))}
                </div>
                <div className={styles.postsContainer}>
                    {isLoading ? 
                        <Loading/> :
                        timeline.map((post, index) => (
                        <PostPreview key={index} post={post}/>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Homepage;