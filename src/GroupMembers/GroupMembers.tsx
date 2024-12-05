import React, { useState } from "react";
import styles from "./GroupMembers.module.css";

interface User {
  username: string;
  
}

interface Group {
  name: string;
  owner_username: string;
  private: boolean;
  members: User[];
  requestedUsers: User[];
}

const GroupDetails: React.FC = () => {
  const [group, setGroup] = useState<Group>({
    name: "Group A",
    owner_username: "owner123",
    private: false,
    members: [
      { username: "user1" },
      { username: "user2" },
      { username: "user3" },
      { username: "user4" },
      { username: "user5" },
      { username: "user6" },
      { username: "user1" },
      { username: "user2" },
      { username: "user3" },
      { username: "user4" },
      { username: "user5" },
      { username: "user6" },
    ],
    requestedUsers: [
      { username: "user7" },
      { username: "user8" },
      { username: "user9" },
      { username: "user10" },
      { username: "user11" },
      { username: "user12" },
    ],
  });

  const [loggedInUser, setLoggedInUser] = useState<User>({
    username: "owner123",
  });

  const [ShowList, setShowList] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false); // To show/hide the confirmation modal
  const [selectedAction, setSelectedAction] = useState<"kick" | "accept" | null>(null); // Store selected action (kick or accept)
  const [selectedUser, setSelectedUser] = useState<User | null>(null); // Store the user selected for action

  const showMembers = () => {
    setShowList(true);
    
  }
  const showRequested = () => {
    setShowList(false);
    
  }

  const MembersCount = group.members.length;
  const RequestedCount = group.requestedUsers.length;

  const [maxUsers, setMaxUser] = useState(5)
  const [showFullUserListModal, setShowFullUserListModal] = useState(false)

  const showAllButtonClicked = () => {
    setMaxUser(1000)
    setShowFullUserListModal(true)
  }

  const closeButtonClicked = () => {
    setMaxUser(5)
    setShowFullUserListModal(false)
  }

  const acceptRequest = (user: User) => {
    setGroup((prevGroup) => ({
      ...prevGroup,
      requestedUsers: prevGroup.requestedUsers.filter(
        (u) => u.username !== user.username
      ),
      members: [...prevGroup.members, user],
    }));
  };

  const kickUser = (user: User) => {
    setGroup((prevGroup) => ({
      ...prevGroup,
      members: prevGroup.members.filter((u) => u.username !== user.username),
    }));
  };

  const handleAction = () => {
    if (selectedAction === "kick" && selectedUser) {
      kickUser(selectedUser);
    } else if (selectedAction === "accept" && selectedUser) {
      acceptRequest(selectedUser);
    }
    setShowConfirmModal(false); // Close the modal after action
    setSelectedAction(null); // Reset action state
    setSelectedUser(null); // Reset user state
  };

  const renderList = () => {
    if (ShowList) {
      return (
        <ul className={styles.list}>
          {group.members.slice(0, maxUsers).map((member) => (
            <li key={member.username} className={styles.ListItem}>
              <div className={styles.profile}>profile</div>
              <div className={styles.UserName}>
                <p>{member.username}</p>
                <p className={styles.level}>Level</p>
              </div>
              <div className={styles.HandleButton}>
                <button onClick={() => { 
                  setSelectedUser(member);
                  setSelectedAction("kick");
                  setShowConfirmModal(true);
                }}>
                  Kick
                </button>
              </div>
            </li>
          ))}
            {group.members.length > maxUsers ? (
          <div className={styles.HandleButton}>
            <button onClick={() => showAllButtonClicked()}>
              Show All
            </button>
          </div>
        ) : (
          <div className={styles.HandleButton}>
            <button onClick={() => closeButtonClicked()}>
              close
            </button>
          </div>

        )
        }
        </ul>
      );
    } else {
      return (
        <ul className={styles.list}>
          {group.requestedUsers.slice(0, maxUsers).map((user) => (
            <li key={user.username} className={styles.ListItem}>
              <div className={styles.profile}>profile</div>
              <div className={styles.UserName}>
                <p>{user.username}</p>
                <p className={styles.level}>Level</p>
              </div>
              <div className={styles.HandleButton}>
                <button onClick={() => { 
                  setSelectedUser(user);
                  setSelectedAction("accept");
                  setShowConfirmModal(true);
                }}>
                  Accept
                </button>
              </div>
            </li>
          ))}
          {group.requestedUsers.length > maxUsers ? (
          <div className={styles.HandleButton}>
            <button onClick={() => showAllButtonClicked()}>
              Show All
            </button>
          </div>
        ) : (
          <div className={styles.HandleButton}>
            <button onClick={() => closeButtonClicked()}>
              close
            </button>
          </div>

        )
        }
        </ul>
      );
    }
  };

  return (
    <div className={styles.GroupMembers}>
      {loggedInUser.username === group.owner_username ? (
        <div>
          <div className={styles.buttons}>
            <button onClick={showMembers} className={styles.button}>
              {MembersCount + " "}Members
            </button>
            <button onClick={showRequested} className={styles.button}>
              {RequestedCount + " "} Requested
            </button>
          </div>
          {renderList()}
        </div>
      ) : (
        <div>
          <button className={styles.button}>{MembersCount + " "}Members</button>
          <ul className={styles.list}>
            {group.members.slice(0, maxUsers).map((member) => (
              <li className={styles.ListItem} key={member.username}>
                <div className={styles.profile}>profile</div>
                <div className={styles.UserName}>
                  <p>{member.username}</p>
                  <p className={styles.level}>level</p>
                </div>
              </li>
            ))}
            {group.members.length > maxUsers ? (
          <div className={styles.HandleButton}>
            <button onClick={() => showAllButtonClicked()}>
              Show All
            </button>
          </div>
        ) : (
          <div className={styles.HandleButton}>
            <button onClick={() => closeButtonClicked()}>
              close
            </button>
          </div>

        )
        }
          </ul>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && selectedUser && (
        <div className={styles.confirmModal}>
          <div className={styles.confirmModalContent}>
            <p>
              {selectedAction === "kick"
                ? `Are you sure you want to kick ${selectedUser.username} out of this group?`
                : `Are you sure you want to accept ${selectedUser.username}'s request to join this group?`}
            </p>
            <div className={styles.confirmModalButtons}>
              <button onClick={handleAction}>Yes</button>
              <button onClick={() => setShowConfirmModal(false)}>No</button>
            </div>
          </div>
        </div>
      )}

      
    </div>
  );
};

export default GroupDetails;
