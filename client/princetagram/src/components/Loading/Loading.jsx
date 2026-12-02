import styles from "./Loading.module.css";

function Loading() {
    return(
        <div className={styles.loadingContainer}>
            <img className={styles.loadingPrinceSymbol} src="../src/assets/Icons/Symbol.png" alt="Prince Symbol" />
            <h1 className={styles.loadingHeading}>Just a moment</h1>
        </div>
    )
}

export default Loading;