import { useState, useEffect } from "react";
import styles from "./MainGroupWindow.module.scss";
import GroupMembers from "../GroupMembers/GroupMembers";
import GroupProfile from "../GroupProfile/GroupProfile";
import Header from "../Header/Header";
import LiveChat from "../LiveChat/LiveChat";

function MainGroupWindow() {
  const [isRightSideVisible, setIsRightSideVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if the screen size is mobile
  const checkMobile = () => {
    if (window.innerWidth <= 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  // Update mobile status on window resize
  useEffect(() => {
    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Cleanup listener on unmount
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <Header />
      <div className={styles.wholePage}>
        {/* Live Chat component */}
        <div
          className={`${styles.liveChat} ${isRightSideVisible ? styles.hidden : ""}`}
        >
          <LiveChat />
        </div>

        {/* Right Side Section */}
        <div
          className={`${styles.rightSide} ${isRightSideVisible ? styles.visible : ""}`}
        >
          <div className={styles.groupProfile}>
            <GroupProfile />
          </div>
          <div className={styles.groupMembers}>
            <GroupMembers />
          </div>
        </div>

        {/* Button to toggle visibility of the right side */}
        {isMobile && (
          <button
            className={styles.toggleButton}
            onClick={() => setIsRightSideVisible(!isRightSideVisible)}
          >
            {isRightSideVisible ? "Close Profile" : "Open Profile"}
          </button>
        )}
      </div>
    </>
  );
}

export default MainGroupWindow;
