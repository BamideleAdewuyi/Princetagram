import styles from "./PostPreview.module.css";
import Avatar from "../Avatar/Avatar";

function PostPreview({ post }) {
    const date = new Date(post.postedAt.substring(0, 10)).toLocaleDateString('en-GB', {month: "short", day: "numeric", year: "numeric"});
    const time = new Date(post.postedAt).toLocaleTimeString("en-GB", { hour: '2-digit', minute: '2-digit' });
    const avatar = post.author.avatar;
    const username = post.author.username;

    return(
        <div className={styles.postPreviewContainer}>
            <div className={styles.postPreviewUserInfo}>
                <Avatar src={avatar} styling={{ height: '3em', width: "3em" }}/>
                <p className={styles.postPreviewUsername}>{username}</p>
            </div>
            <p className={styles.postPreviewText}>{post.text}</p>
            <div className={styles.postPreviewDateAndTime}>
                <p className={styles.postPreviewTime}>{time}</p>
                <p className={styles.postPreviewDate}>{date}</p>
            </div>
        </div>
    )
}

export default PostPreview