import { useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router";


function Homepage() {

    const { user } = useOutletContext();

    const navigate = useNavigate();
    useEffect(() => {
            if (!user) {
                navigate("/", { replace: true })
            };
        }, [user, navigate]);
}

export default Homepage;