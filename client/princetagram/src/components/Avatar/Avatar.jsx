import styles from "./Avatar.module.css";

function Avatar({ src, handleClick, className, alt, styling }) {
    return(
        <div onClick={handleClick} className={className} style={styling}>
            <img src={src} alt={alt ? alt : "User avatar"} />
        </div>
    )
}

export default Avatar