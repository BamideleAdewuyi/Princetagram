import styles from "./Navbar.module.css";
import { Link, useOutletContext, useNavigate } from "react-router";
import { useEffect } from "react";

function Navbar() {

    const { user, setUser } = useOutletContext();
    const navigate = useNavigate();
    useEffect(() => {
                if (!user) {
                    navigate("/", { replace: true })
                };
            }, [user, navigate]);
    return (
        <div className={styles.navbarContainer}>
            <img className={styles.navbarPrinceSymbol} src="../src/assets/Icons/Symbol.png" alt="Prince Symbol" />
            <Link className={styles.navbarLink} to={"/"}><img className={styles.navbarIcon} src="../src/assets/Icons/home-account.svg" alt="Home Icon" />Home</Link>
            <Link className={styles.navbarLink} to={`/profile/${user && user.id}`}><img className={styles.navbarIcon} src="../src/assets/Icons/card-account-details.svg" alt="Profile Icon" />Profile</Link>
            <Link className={styles.navbarLink} to={"/findFriends"}><img className={styles.navbarIcon} src="../src/assets/Icons/magnify.svg" alt="Magnifying Glass Icon" />Find Friends</Link>
            <Link className={styles.navbarLink}><img className={styles.navbarIcon} src="../src/assets/Icons/account-group.svg" alt="Home Icon" />Friends</Link>
            <button type="button" className={styles.navbarButton}><img className={styles.navbarIcon} src="../src/assets/Icons/account-plus.svg" alt="Add Friend Icon" />Friend Requests</button>
            <Link className={styles.navbarLink} onClick={() => {
                    setUser(null);
                    localStorage.removeItem("token");
            }}><img className={styles.navbarIcon} src="../src/assets/Icons/Logout--Streamline-Carbon.svg" alt="Logout Icon" />Log Out</Link>
        </div>
    )
}

export default Navbar;