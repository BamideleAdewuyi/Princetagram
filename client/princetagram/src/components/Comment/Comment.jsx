import styles from "./Comment.module.css";
import Avatar from "../Avatar/Avatar";
import { Link } from "react-router";
import { useState, useEffect } from "react";

function Comment({ comment }) {
    const [author, setAuthor] = useState(null);
    
    return (
        <div className={styles.commentContainer}>
            <p className={styles.commentText}>{comment.text}</p>
        </div>
    )
};

export default Comment;