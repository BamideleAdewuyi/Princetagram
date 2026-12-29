import styles from "./Post.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import Avatar from "../Avatar/Avatar";
import { useParams, useOutletContext, Link } from "react-router";
import { useEffect, useState } from "react";
import Comment from "../Comment/Comment";
import Error from "../Error/Error";
import thumbsUpIcon from "../../assets/Icons/Thumbs-Up.png";

function Post() {
    const params = useParams();
    const { user } = useOutletContext();
    const { postId } = params;
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [newComment, setNewComment] = useState("");
    const [errors, setErrors] = useState([]);
    const [refreshKey, setRefreshKey] = useState(false);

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
    }, [postId, refreshKey]);

    async function postNewComment(e) {
        e.preventDefault();
        const postId = post.id;
        const text = newComment;
        const commentObj = { text, postId };

        const token = localStorage.getItem("token");
        
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/comment/new`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(commentObj),
        })

        const data = await res.json();

        if (data.msg) {
            console.log(data.msg);
            setNewComment('');
            setErrors([]);
            setRefreshKey(prev => !prev);
        } else {
            setErrors(data.errors.map((error) => error.msg));
        }

        } catch(error) {
            console.log(error)
        }
    }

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
                setRefreshKey(prev => !prev);
            } else {
                console.log(data.errors)
                setErrors(data.errors.map((error) => error.msg));
            }

        } catch(error) {
            console.log(error)
        }
    };
    
    if (!isLoading && post) {
        return (
            <div className={styles.postContainer}>
                <Navbar />
                <div className={styles.postInfoAndCommentsContainer}>
                    <div className={styles.postInfoContainer}>
                        <Link className={styles.authorLink} to={`/profile/${post.author.id}`}>
                            <div className={styles.userInfoContainer}>
                                <Avatar src={post.author.avatar} className={styles.postAvatarContainer} />
                                <h1 className={styles.postUsername}>{post.author.username}</h1>
                            </div>
                        </Link>
                        <div className={styles.postTextContainer}>
                            <p className={styles.postText}>{post.text}</p>
                        </div>
                        <div className={styles.postLikesContainer}>
                            {post.likes.some(e => e.authorId == user.id) ? 
                                <p onClick={unlikePost} className={styles.postLikeButton}><img className={styles.likeIcon} style={ {transform: "rotateX(180deg)"}} src={thumbsUpIcon} alt="Unlike Icon" />unlike</p> :
                                <p onClick={likePost} className={styles.postLikeButton}><img className={styles.likeIcon} src={thumbsUpIcon} alt="Like Icon" />like</p>
                            }
                            {post.likes.length == 1 ? 
                            <p className={styles.postLikes}>1 like</p> :
                            <p className={styles.postLikes}>{post.likes.length} likes</p>}
                        </div>
                        <div className={styles.postDateAndTimeContainer}>
                            <p className={styles.postTime}>{new Date(post.postedAt).toLocaleTimeString("en-GB", { hour: '2-digit', minute: '2-digit' })}</p>
                            <p className={styles.postDate}>{new Date(post.postedAt.substring(0, 10)).toLocaleDateString('en-GB', {month: "short", day: "numeric", year: "numeric"})}</p>
                        </div>
                    </div>
                    <div className={styles.commentFormContainer}>
                        <form className={styles.commentForm} onSubmit={postNewComment}>
                                <textarea className={styles.commentFormTextArea} name="comment" placeholder="New comment" type="text" value={newComment} onChange={e => setNewComment(e.target.value)}/>
                                <div className={styles.errorsContainer}>
                                    {errors.length > 0 &&
                                    errors.map((error, index) => (
                                        <Error key={index} error={error}/>
                                    ))}
                                </div>
                                <button className={styles.commentFormButton} type="submit">Comment</button>
                        </form>
                    </div>
                    <div className={styles.commentsContainer}>
                            <h2 className={styles.postCommentHeading}>Comments</h2>
                            {
                                post.comments.length > 0 ?
                                <div className={styles.comments}>
                                    {post.comments.map((comment, index) => (
                                        <Comment key={index} comment={comment}/>
                                    ))}
                                </div> :
                                <h2 className={styles.noCommentsHeading}>No comments</h2>
                            }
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