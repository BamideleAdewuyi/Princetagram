import styles from "./Avatar.module.css";

function Avatar({ src, handleClick, styling, alt }) {
    return(
        <div onClick={() => handleClick()} className={styles.avatarContainer} style={styling}>
            <img src={src} alt={alt ? alt : "User avatar"} />
        </div>
    )
}

export default Avatar