import styles from "./PostPreview.module.css";

function PostPreview({ post }) {
    return(
        <div className={styles.postPreviewContainer}>
            <p className={styles.postText}>{post.text}</p>
        </div>
    )
}

export default PostPreview