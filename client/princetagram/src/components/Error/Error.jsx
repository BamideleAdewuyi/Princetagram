import styles from "./Error.module.css";

function Error({ error }) {
    return(
        <div className={styles.errorContainer}>
            <p className={styles.errorText}>{error}</p>
        </div>
    )
}

export default Error