import styles from "./Avatar.module.css";

function Avatar({ src, handleClick, styling, alt }) {
    return(
        <div onClick={() => handleClick(name)} className={styles.avatarContainer}>
            <img className={styling} src={src} alt={alt ? alt : "User avatar"} />
        </div>
    )
}

export default Avatar