import styles from "./Post.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import Avatar from "../Avatar/Avatar";
import { useParams, useOutletContext } from "react-router";
import { useEffect, useState } from "react";

function Post() {
    const params = useParams();
    const { postId } = params;
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getPost() {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch(`${import.meta.env.VITE_API_PORT}/post/${postId}`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                });

                const data = await res.json();

                if (res.ok) {
                    setPost(data.post);
                    setIsLoading(false);
                } else {
                    console.log("Post unavailable")
                    setIsLoading(false);
                }


            } catch (error) {
                console.log(error);
            }
        }
        getPost();
    }, [postId]);
    
    if (!isLoading && post) {
        return (
            <div className={styles.postContainer}>
                <Navbar />
                <div className={styles.postInfoContainer}>
                    <div className={styles.userInfoContainer}>

                    </div>
                    <div className={styles.postTextContainer}>
        
                    </div>
                    <div className={styles.postLikesContainer}>
        
                    </div>
                    <div className={styles.postDateAndTimeContainer}>
        
                    </div>
                    <div className={styles.commentsContainer}>
        
                    </div>
                </div>
            </div>
        )
    } else {
        return (
            <Loading />
        )
    }
};

export default Post;