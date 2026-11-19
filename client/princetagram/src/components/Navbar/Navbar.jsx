import styles from "./Navbar.module.css";
import { Link } from "react-router";

function Navbar() {
    return (
        <div className={styles.navbarContainer}>
            <Link className={styles.navbarLink}>Home</Link>
            <Link className={styles.navbarLink}>Profile</Link>
            <Link className={styles.navbarLink}>Find Friends</Link>
            <Link className={styles.navbarLink}>Friends</Link>
            <button type="button" className={styles.navbarButton}>Friend Requests</button>
            <Link className={styles.navbarLink}>Log Out</Link>
        </div>
    )
}

export default Navbar;