import styles from "./FindFriends.module.css";
import Avatar from "../Avatar/Avatar";
import Navbar from "../Navbar/Navbar";
import { useEffect, useState } from "react";

function FindFriends() {
    const [otherUsers, setOtherUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getOtherUsers() {
            
        }
        getOtherUsers();
    }, []);

    return(
        <div className={styles.findFriendsContainer}>
            <Navbar />

        </div>
    )
}

export default FindFriends;