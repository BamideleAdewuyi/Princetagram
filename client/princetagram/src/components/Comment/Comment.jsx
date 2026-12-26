import styles from "./Comment.module.css";
import Avatar from "../Avatar/Avatar";
import { Link } from "react-router";

function Comment({ comment }) {
    return (
        <div className={styles.commentContainer}>
            <Avatar src={comment.author.avatar}/>
            <h1 className={styles.commentAuthorUsername}>{comment.author.username}</h1>
            <p className={styles.commentText}>{comment.text}</p>
        </div>
    )
};

export default Comment;