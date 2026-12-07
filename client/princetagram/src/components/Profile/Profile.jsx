import styles from "./Profile.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import { useParams } from "react-router";
import { useEffect, useState } from "react";

function Profile() {
    const params = useParams();
    const { userId } = params;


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