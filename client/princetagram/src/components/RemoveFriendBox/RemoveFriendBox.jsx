import styles from "./RemoveFriendBox.module.css";
import { useRef, useEffect } from "react";

function RemoveFriendBox({ userId, open, closeBox, handleClick, username, friendId }) {
    const dialogRef = useRef();
    useEffect(() => {
        if (dialogRef.current) {
            if (open) {
                dialogRef.current.showModal();
            } else {
                dialogRef.current.close();
            }
        }
    }, [open]);

    return(
        <div className={styles.removeFriendBoxContainer}>
            <dialog className={styles.removeFriendDialog} ref={dialogRef}>
                <h4 className={styles.areYouSureHeading}>Are you sure you want to delete {username}?</h4>
                <div className={styles.removeButtonsContainer}>
                    <button className={styles.confirmDeleteButton} onClick={() => handleClick(friendId)}>Delete</button>
                    <button className={styles.cancelDeleteButton} onClick={() => closeBox()}>Cancel</button>
                </div>
            </dialog>
        </div>
    )
}

export default RemoveFriendBox;