import styles from "./Comment.module.css";
import Avatar from "../Avatar/Avatar";
import { Link } from "react-router";

function Comment({ comment }) {
    return (
        <div className={styles.commentContainer}>
            <p className={styles.commentText}>{comment.text}</p>
        </div>
    )
};

export default Comment;