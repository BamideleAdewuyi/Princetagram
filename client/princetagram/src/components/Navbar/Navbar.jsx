import styles from "./Navbar.module.css";
import { Link, useOutletContext } from "react-router";

function Navbar() {

    const { setUser } = useOutletContext();
    return (
        <div className={styles.navbarContainer}>
            <img className={styles.navbarPrinceSymbol} src="../src/assets/Icons/Symbol.png" alt="Prince Symbol" />
            <Link className={styles.navbarLink}>Home</Link>
            <Link className={styles.navbarLink}>Profile</Link>
            <Link className={styles.navbarLink}>Find Friends</Link>
            <Link className={styles.navbarLink}>Friends</Link>
            <button type="button" className={styles.navbarButton}>Friend Requests</button>
            <Link className={styles.navbarLink} onClick={() => {
                    setUser(null);
                    localStorage.removeItem("token");
            }}>Log Out</Link>
        </div>
    )
}

export default Navbar;