import styles from "./Navbar.module.css";
import { Link, useOutletContext, useNavigate } from "react-router";
import { useEffect } from "react";
import princeSymbol from "../../assets/Icons/Symbol.png";
import homeIcon from "../../assets/Icons/home-account.svg";
import profileIcon from "../../assets/Icons/card-account-details.svg";
import magnifyingGlassIcon from "../../assets/Icons/magnify.svg";
import friendsIcon from "../../assets/Icons/account-group.svg";
import logOutIcon from "../../assets/Icons/Logout--Streamline-Carbon.svg";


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
            <img className={styles.navbarPrinceSymbol} src={princeSymbol} />
            <Link className={styles.navbarLink} to={"/"}><img className={styles.navbarIcon} src={homeIcon} alt="Home Icon" />Home</Link>
            <Link className={styles.navbarLink} to={`/profile/${user && user.id}`}><img className={styles.navbarIcon} src={profileIcon} alt="Profile Icon" />Profile</Link>
            <Link className={styles.navbarLink} to={"/findFriends"}><img className={styles.navbarIcon} src={magnifyingGlassIcon} alt="Magnifying Glass Icon" />Find Friends</Link>
            <Link className={styles.navbarLink} to={"/friends"}><img className={styles.navbarIcon} src={friendsIcon} alt="Friends Icon" />Friends</Link>
            <Link className={styles.navbarLink} onClick={() => {
                    setUser(null);
                    localStorage.removeItem("token");
            }}><img className={styles.navbarIcon} src={logOutIcon} alt="Logout Icon" />Log Out</Link>
        </div>
    )
}

export default Navbar;