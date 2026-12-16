import styles from "./FindFriends.module.css";
import Avatar from "../Avatar/Avatar";
import Navbar from "../Navbar/Navbar";
import { useEffect, useState } from "react";

function FindFriends() {
    const [otherUsers, setOtherUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getOtherUsers() {
            const token = localStorage.getItem("token");
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/findOtherUsers`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                });
            const data = await res.json();

            if (res.ok) {
                    setOtherUsers(data.users);
                    setIsLoading(false);
                } else {
                    console.log("Users unavailable")
                    setIsLoading(false);
                }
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