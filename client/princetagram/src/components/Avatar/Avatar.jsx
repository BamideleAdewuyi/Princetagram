import styles from "./Avatar.module.css";

function Avatar({ src, handleClick, styling, alt, className }) {
    return(
        <div onClick={() => handleClick()} className={styles.avatarContainer} style={styling}>
            <img className={className} src={src} alt={alt ? alt : "User avatar"} />
        </div>
    )
}

export default Avatar