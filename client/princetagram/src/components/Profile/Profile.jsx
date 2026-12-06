import styles from "./Profile.module.css";
import Navbar from "../Navbar/Navbar";

function Profile() {
    return (
        <div className={styles.profileContainer}>
            <Navbar />
        </div>
    )
}

export default Profile;