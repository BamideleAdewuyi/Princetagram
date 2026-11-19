import styles from "./Homepage.module.css";
import { useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router";
import Navbar from "../Navbar/Navbar";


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
            <Navbar />
        </div>
    )
}

export default Homepage;