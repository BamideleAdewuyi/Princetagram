import styles from "./Avatar.module.css";

function Avatar({ src, name, handleClick, styling }) {
    return(
        <div onClick={() => handleClick(name)} className={styles.avatarContainer}>
            <img className={styling} src={src} alt={`Image of ${name}`} />
        </div>
    )
}

export default Avatar