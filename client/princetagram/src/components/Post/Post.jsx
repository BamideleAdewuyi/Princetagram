import styles from "./Post.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import Avatar from "../Avatar/Avatar";
import { useParams, useOutletContext } from "react-router";
import { useEffect, useState } from "react";

function Post() {
    const params = useParams();
    const { postId } = params;
    const [post, setPost] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    
    return (
        <div className={styles.postContainer}>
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
    )
};

export default Post;