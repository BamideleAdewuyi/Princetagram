import styles from "./Homepage.module.css";
import { useEffect } from "react";
import { useNavigate, useOutletContext, Link } from "react-router";


function Homepage() {

    const { user, setUser } = useOutletContext();

    const navigate = useNavigate();
    useEffect(() => {
            if (!user) {
                navigate("/", { replace: true })
            };
        }, [user, navigate]);

    return(
        <div className={styles.homepageContainer}>

        </div>
    )
}

export default Homepage;