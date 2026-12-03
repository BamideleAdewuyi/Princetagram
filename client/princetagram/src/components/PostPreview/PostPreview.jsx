import styles from "./PostPreview.module.css";
import Avatar from "../Avatar/Avatar";

function PostPreview({ post }) {
    const date = new Date(post.postedAt.substring(0, 10)).toLocaleDateString('en-GB', {month: "short", day: "numeric", year: "numeric"});
    const time = new Date(post.postedAt).toLocaleTimeString("en-GB", { hour: '2-digit', minute: '2-digit' })

    return(
        <div className={styles.postPreviewContainer}>
            <p className={styles.postText}>{post.text}</p>
            <p className={styles.postTime}>{time}</p>
            <p className={styles.postDate}>{date}</p>
        </div>
    )
}

export default PostPreview