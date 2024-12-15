import React from 'react'
import styles from "./MainGroupWindow.module.scss"
import GroupMembers from '../GroupMembers/GroupMembers'
import GroupProfile from '../GroupProfile/GroupProfile';



function MainGroupWindow() {
  return (
    <>
    <div>
        <GroupProfile/>
    </div>
    <div className={styles.Groupmember}>
        <GroupMembers></GroupMembers>
    </div>
    </>
  )
}

export default MainGroupWindow