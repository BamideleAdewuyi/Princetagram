import styles from "./Post.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import Avatar from "../Avatar/Avatar";
import { useParams, useOutletContext } from "react-router";
import { useEffect, useState } from "react";

function Post() {
    return (
        <div className={styles.postContainer}>

        </div>
    )
};

export default Post;