import styles from "./Loading.module.css";
import princeSymbol from "../../assets/Icons/Symbol.png";

function Loading() {
    return(
        <div className={styles.loadingContainer}>
            <img className={styles.loadingPrinceSymbol} src={princeSymbol} />
            <h1 className={styles.loadingHeading}>Just a moment</h1>
        </div>
    )
}

export default Loading;