import styles from "./Profile.module.css";
import Navbar from "../Navbar/Navbar";

function Profile({ userId }) {
    return (
        <div className={styles.profileContainer}>
            <Navbar />
            <div className={styles.timelineContainer}>
                <div className={styles.userInfoContainer}>

                </div>
                <div className={styles.postsContainer}>
                    
                </div>
            </div>
        </div>
    )
}

export default Profile;