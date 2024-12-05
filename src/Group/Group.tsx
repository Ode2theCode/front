// import React from 'react';
// import './Group.css';

// interface GroupProps {
//   name: string;
//   lastMessage: string;
//   time: string;
//   avatarUrl: string;
// }

// const Group: React.FC<GroupProps> = ({ name, lastMessage, time, avatarUrl }) => {
//   return (
//     <div className="group">
//       <img src={avatarUrl} alt="Avatar" className="group-avatar" />
//       <div className="group-info">
//         <div className="group-name">{name}</div>
//         <div className="group-last-message">{lastMessage}</div>
//       </div>
//       <div className="group-time">{time}</div>
//     </div>
//   );
// };

// export default Group;


import React from 'react';
import './Group.css'; // Assuming you have a CSS file for styling

interface GroupProps {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  avatarUrl: string;
}

const Group: React.FC<GroupProps> = ({ id, name, lastMessage, time, avatarUrl }) => {
  return (
    <div className="group" key={id}>
      <div className="group-avatar">
        <img src={avatarUrl} alt={`${name} avatar`} />
      </div>
      <div className="group-info">
        <div className="group-header">
          <span className="group-name">{name}</span>
          <span className="group-time">{time}</span>
        </div>
        <div className="group-last-message">{lastMessage}</div>
      </div>
    </div>
  );
};

export default Group;