import styles from "./FindFriends.module.css";
import Avatar from "../Avatar/Avatar";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import RemoveFriendBox from "../RemoveFriendBox/RemoveFriendBox";
import { useEffect, useState } from "react";
import { useOutletContext, Link } from "react-router";

function FindFriends() {
    const [otherUsers, setOtherUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState([]);
    const [open, setOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [friendId, setFriendId] = useState("");

    const { user, setUser } = useOutletContext();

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

    async function sendRequest(receiverId) {
        const requestObj = { receiverId };
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/friendRequest`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(requestObj)
        })

        const data = await res.json();

        if (res.ok) {
            console.log("Request sent");
            setUser(data.newRequest.sender);
        } else {
            setErrors(data.errors);
        }

        } catch (error) {
            console.log(error);
        }
    }

    async function acceptRequest(senderId) {
        const acceptObj = { senderId };
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/acceptRequest`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(acceptObj)
        })

        const data = await res.json();

        if (res.ok) {
            console.log("Request accepted");
            setUser(data.newFriend.receiver);
        } else {
            setErrors(data.errors);
        }

        } catch (error) {
            console.log(error);
        }
    };

    async function declineRequest(senderId) {
        const declineObj = { senderId };
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/declineRequest`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(declineObj)
        })

        const data = await res.json();

        if (res.ok) {
            console.log("Request declined");
            setUser(data.declinedRequest);
        } else {
            setErrors(data.errors);
        }

        } catch (error) {
            console.log(error);
        }
    };

    async function cancelRequest(receiverId) {
        const cancelObj = { receiverId };
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/cancelRequest`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(cancelObj)
        })

        const data = await res.json();

        if (res.ok) {
            console.log("Request cancelled");
            setUser(data.cancelledRequest);
        } else {
            setErrors(data.errors);
        }

        } catch (error) {
            console.log(error);
        }
    };

    async function deleteFriend(friendId) {
        const deleteObj = { friendId };
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/deleteFriend`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(deleteObj)
        })

        const data = await res.json();

        if (res.ok) {
            console.log("Friend deleted");
            setUser(data.deletedFriend);
            setOpen(false);
        } else {
            setErrors(data.errors);
        }

        } catch (error) {
            console.log(error);
        }
    }

    function openDialog(username, friendId) {
        setOpen(true);
        setUsername(username);
        setFriendId(friendId);
    };

    function closeBox() {
        setOpen(false);
    };

    return(
        <div className={styles.findFriendsContainer}>
            <Navbar />
            <div className={styles.accountsContainer}>
                {isLoading ? 
                        <Loading/> :
                        otherUsers.length > 0 && user ?
                        otherUsers.map((otherUser, index) => (
                            <div key={index} className={styles.account}>
                                <Avatar src={otherUser.avatar} styling={{ height: '9em', width: "9em", padding: "1em" }}/>
                                <h2 className={styles.accountUsernameText}>{otherUser.username}</h2>
                                {user.friendIds.includes(otherUser.id) ?
                                <div className={styles.isFriendContainer}>
                                    <Link className={styles.profileLink} to={`/profile/${otherUser.id}`}>Go to profile</Link>
                                    <button className={styles.removeFriendButton} onClick={() => openDialog(otherUser.username, otherUser.id)}>Remove Friend</button>
                                </div> :
                                user.requestsSent.includes(otherUser.id) ?
                                <div className={styles.cancelRequestContainer}>
                                    <button className={styles.cancelRequestButton} onClick={() => cancelRequest(otherUser.id)}>Cancel Request</button>
                                </div> :
                                user.requestsReceived.includes(otherUser.id) ?
                                <div className={styles.requestsReceivedContainer}>
                                    <button className={styles.acceptRequestButton} onClick={() => acceptRequest(otherUser.id)}>Accept</button>
                                    <button className={styles.declineRequestButton} onClick={() => declineRequest(otherUser.id)}>Decline</button>
                                </div> :
                                <div className={styles.sendRequestContainer}>
                                    <button className={styles.sendRequestButton} onClick={() => sendRequest(otherUser.id)}>Add</button>
                                </div>
                                }
                                <RemoveFriendBox open={open} closeBox={closeBox} username={username} friendId={friendId} handleClick={deleteFriend} />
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