import styles from "./Friends.module.css";
import Avatar from "../Avatar/Avatar";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import RemoveFriendBox from "../RemoveFriendBox/RemoveFriendBox";
import { useEffect, useState } from "react";
import { useOutletContext, Link } from "react-router";

function Friends() {
    const [friends, setFriends] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState([]);
    const [open, setOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [friendId, setFriendId] = useState("");

    const { user, setUser } = useOutletContext();

    useEffect(() => {
        async function getOtherUsers() {
            const token = localStorage.getItem("token");
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/friends`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                });
            const data = await res.json();

            if (res.ok) {
                    setFriends(data.friends);
                    setIsLoading(false);
                } else {
                    console.log("Friends unavailable")
                    setIsLoading(false);
                }
        }
        getOtherUsers();
    }, []);

    async function deleteFriend(friendId) {
        const deleteObj = { friendId };
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_PORT}/deleteFriend`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}`, "content-type": "application/json" },
            body: JSON.stringify(deleteObj),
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
       <div className={styles.friendsContainer}>
            <Navbar />
            <div className={styles.accountsContainer}>
                {isLoading ? 
                        <Loading/> :
                        friends.length > 0 && user ?
                        friends.map((friend, index) => (
                            <div key={index} className={styles.account}>
                                <Avatar src={friend.avatar} styling={{ height: '9em', width: "9em", padding: "1em" }}/>
                                <h2 className={styles.accountUsernameText}>{friend.username}</h2>
                                <div className={styles.friendContainer}>
                                    <Link className={styles.profileLink} to={`/profile/${friend.id}`}>Go to profile</Link>
                                    <button className={styles.removeFriendButton} onClick={() => openDialog(friend.username, friend.id)}>Remove Friend</button>
                                </div>
                                <RemoveFriendBox open={open} closeBox={closeBox} username={username} friendId={friendId} handleClick={deleteFriend} />
                            </div>
                    )) : 
                    <div className={styles.noFriendsContainer}>
                        <h1 className={styles.noFriendsHeading}>You have no friends</h1>
                    </div>
                    }
            </div>
       </div>
    )
};

export default Friends;