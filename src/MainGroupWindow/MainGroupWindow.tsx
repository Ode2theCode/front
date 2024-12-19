import React from 'react'
import styles from "./MainGroupWindow.module.scss"
import GroupMembers from '../GroupMembers/GroupMembers'
import GroupProfile from '../GroupProfile/GroupProfile';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';



function MainGroupWindow() {
  return (
    <>
    <Header />
    <div style={{ paddingTop: "60px" }}>
    <div>
        <GroupProfile/>
    </div>
    <div className={styles.Groupmember}>
        <GroupMembers></GroupMembers>
    </div>
    </div>
    <Footer />
    </>
  )
}

export default MainGroupWindow