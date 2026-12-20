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

    return(
       <div className={styles.friendsContainer}>

       </div>
    )
};

export default Friends;