import styles from "./Comment.module.css";
import Avatar from "../Avatar/Avatar";
import { Link } from "react-router";

function Comment({ comment }) {
    return (
        <div className={styles.commentContainer}>
            <div className={styles.commentAuthorInfoContainer}>
                <Avatar src={comment.author.avatar} styling={{ height: '3em', width: "3em" }}/>
                <h1 className={styles.commentAuthorUsername}>{comment.author.username}</h1>
            </div>
            <p className={styles.commentText}>{comment.text}</p>
        </div>
    )
};

export default Comment;