import styles from "./FindFriends.module.css";
import Avatar from "../Avatar/Avatar";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";

function FindFriends() {
    const [otherUsers, setOtherUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const { user } = useOutletContext();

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

    async function sendRequest(e) {
        e.preventDefault();




        
    }

    return(
        <div className={styles.findFriendsContainer}>
            <Navbar />
            <div className={styles.accountsContainer}>
                {isLoading ? 
                        <Loading/> :
                        otherUsers.length > 0 ?
                        otherUsers.map((otherUser, index) => (
                            <div className={styles.account}>
                                <Avatar key={index} src={otherUser.avatar} styling={{ height: '9em', width: "9em", padding: "1em" }}/>
                                <h2 className={styles.accountUsernameText}>{otherUser.username}</h2>
                                {user.friendIds.includes(otherUser.id) ?
                                <div className={styles.isFriendContainer}>
                                    <h3 className={styles.isFriendText}>Friend</h3>
                                </div> :
                                user.requestsSent.includes(otherUser.id) &&
                                <div className={styles.requestSentContainer}>
                                    <h3 className={styles.requestSentText}>Request Sent</h3>
                                </div> ?
                                user.requestsReceived.includes(otherUser.id) &&
                                <div className={styles.requestsReceivedContainer}>
                                    <h3 className={styles.requestsReceivedText}>Accept Request</h3>
                                </div> :
                                <div className={styles.sendRequestContainer}>
                                    <button className={styles.sendRequestButton}>Add</button>
                                </div>
                                }
                            </div>
                    )) : 
                    <div className={styles.noOtherUsersContainer}>
                        <h1 className={styles.noOtherUsersHeading}>There are no other users</h1>
                    </div>
                    }
            </div>
        </div>
    )
}

export default FindFriends;