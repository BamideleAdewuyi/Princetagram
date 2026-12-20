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
    return(
       <div className={styles.friendsContainer}>

       </div>
    )
};

export default Friends;