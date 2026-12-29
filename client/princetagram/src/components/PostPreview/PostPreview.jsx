import styles from "./PostPreview.module.css";
import Avatar from "../Avatar/Avatar";
import Loading from "../Loading/Loading";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import thumbsUpIcon from "../../assets/Icons/Thumbs-Up.png";

function PostPreview({ post }) {
    const date = new Date(post.postedAt.substring(0, 10)).toLocaleDateString('en-GB', {month: "short", day: "numeric", year: "numeric"});
    const time = new Date(post.postedAt).toLocaleTimeString("en-GB", { hour: '2-digit', minute: '2-digit' });
    const avatar = post.author.avatar;
    const username = post.author.username;
    const [isLoading, setIsLoading] = useState(true);
    const [like, setLike] = useState(null);
    const [refreshKey, setRefreshKey] = useState(false);
    const [numLikes, setNumLikes] = useState(post.likes.length);
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        async function getLike() {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/like/${post.id}`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                })

                const data = await res.json();
                
                if (res.ok) {
                    setLike(data.like);
                    setIsLoading(false);
                } else {
                    console.log("Like unavailable")
                    setIsLoading(false);
                }

            } catch (error) {
                console.log(error)
                setIsLoading(false);
            }
        }
        getLike()
    }, [post, refreshKey]);

    async function likePost(e) {
        e.preventDefault();
        const postId = Number(post.id);
        const likeObj = { postId };
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/like/new`, {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
                body: JSON.stringify(likeObj),
            });

            const data = await res.json();
            
            if (data.msg) {
                console.log(data.msg);
                setNumLikes(numLikes + 1);
                setRefreshKey(prev => !prev);
            } else {
                console.log(data.errors)
                setErrors(data.errors.map((error) => error.msg));
            }

        } catch(error) {
            console.log(error)
        }
    };

    async function unlikePost(e) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/like/delete/${post.id}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` },
            });

            const data = await res.json();
            
            if (data.msg) {
                console.log(data.msg);
                setNumLikes(numLikes - 1);
                setRefreshKey(prev => !prev);
            } else {
                console.log(data.errors)
                setErrors(data.errors.map((error) => error.msg));
            }

        } catch(error) {
            console.log(error)
        }
    };

    return(
        <div className={styles.postPreviewContainer}>
            <Link className={styles.userPreviewLink} to={`/profile/${post.authorId}`}>
                <div className={styles.postPreviewUserInfo}>
                    <Avatar src={avatar} className={styles.postPreviewAvatarContainer} />
                    <p className={styles.postPreviewUsername}>{username}</p>
                </div>
            </Link>
            <Link className={styles.postPreviewLink} to={`/post/${post.id}`}>
                <p className={styles.postPreviewText}>{post.text}</p>
            </Link>
            <div className={styles.postPreviewInteractionsContainer}>
                {
                    isLoading ? 
                        <Loading/> :
                    like ? 
                    <p onClick={unlikePost} className={styles.postPreviewLikeButton}><img className={styles.likeIcon} style={ {transform: "rotateX(180deg)"}} src={thumbsUpIcon} />unlike</p> :
                    <p onClick={likePost} className={styles.postPreviewLikeButton}><img className={styles.likeIcon} src={thumbsUpIcon} alt="Like Icon" />like</p>
                }
                {numLikes == 1 ? 
                <p className={styles.postPreviewLikes}>1 like</p> :
                <p className={styles.postPreviewLikes}>{numLikes} likes</p>}
                {post.comments.length == 1 ? 
                <p className={styles.postPreviewComments}>1 comment</p> :
                <p className={styles.postPreviewComments}>{post.comments.length} comments</p>}
            </div>
            <div className={styles.postPreviewDateAndTime}>
                <p className={styles.postPreviewTime}>{time}</p>
                <p className={styles.postPreviewDate}>{date}</p>
            </div>
        </div>
    )
}

export default PostPreview