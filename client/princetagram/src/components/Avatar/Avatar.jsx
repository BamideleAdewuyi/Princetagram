import styles from "./Avatar.module.css";

function Avatar({ src, handleClick, className, alt }) {
    return(
        <div onClick={() => handleClick()} className={className}>
            <img src={src} alt={alt ? alt : "User avatar"} />
        </div>
    )
}

export default Avatar