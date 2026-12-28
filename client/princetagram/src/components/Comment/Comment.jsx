import styles from "./Comment.module.css";
import Avatar from "../Avatar/Avatar";
import { Link } from "react-router";

function Comment({ comment }) {
    const date = new Date(comment.postedAt.substring(0, 10)).toLocaleDateString('en-GB', {month: "short", day: "numeric", year: "numeric"});
    const time = new Date(comment.postedAt).toLocaleTimeString("en-GB", { hour: '2-digit', minute: '2-digit' });
    return (
        <div className={styles.commentContainer}>
            <Link to={`/profile/${comment.authorId}`} className={styles.commentAuthorLink}>
                <div className={styles.commentAuthorInfoContainer}>
                    <Avatar src={comment.author.avatar} styling={{ height: '3em', width: "3em" }}/>
                    <h1 className={styles.commentAuthorUsername}>{comment.author.username}</h1>
                </div>
            </Link>
            <p className={styles.commentText}>{comment.text}</p>
            <div className={styles.commentDateAndTime}>
                    <p className={styles.commentTime}>{time}</p>
                    <p className={styles.commentDate}>{date}</p>
            </div>
        </div>
    )
};

export default Comment;