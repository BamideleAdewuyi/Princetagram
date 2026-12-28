import styles from "./Profile.module.css";
import Navbar from "../Navbar/Navbar";
import Loading from "../Loading/Loading";
import PostPreview from "../PostPreview/PostPreview";
import Avatar from "../Avatar/Avatar";
import { useParams, useOutletContext } from "react-router";
import { useEffect, useState } from "react";

function Profile() {
    const params = useParams();
    const { userId } = params;
    const { user } = useOutletContext();

    const [profile, setProfile] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function getProfile() {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch(`${import.meta.env.VITE_API_PORT}/posts/${userId}`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                });

                const data = await res.json();

                if (res.ok) {
                    setProfile(data.profile);
                    setIsLoading(false);
                } else {
                    console.log("Timeline unavailable")
                    setIsLoading(false);
                }
                
            } catch (error) {
                console.log(error);
            }
        }
        getProfile();
    }, [userId])

    return (
        <div className={styles.profileContainer}>
            <Navbar />
            <div className={styles.timelineContainer}>
                {isLoading ? 
                <Loading /> :
                <>
                    <div className={styles.userInfoContainer}>
                        <Avatar src={profile.user.avatar} styling={{ height: '12em', width: "12em" }}/>
                        <h1 className={styles.usernameText}>{profile.user.username}</h1>
                    </div>
                    <div className={styles.postsContainer}>
                        {profile.posts.length > 0 ? profile.posts.map((post, index) => (
                        <PostPreview key={index} post={post}/>
                        )) : <h2 className={styles.noPostsHeading}>No Posts Yet</h2>}
                    </div>
                </>
                }
            </div>
        </div>
    )
}

export default Profile;