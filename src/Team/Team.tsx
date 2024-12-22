import React from "react";
import "./Team.css";
import Footer from "../Footer/Footer";
import ProfileCard from "../ProfileCard/ProfileCard";
import Header from "../Header/Header";

const Team: React.FC = () => {
  // Example data for the team members
  const teamMembers = [
    {
      name: "Tina Mohammadpour",
      role: "Frontend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://www.pngall.com/wp-content/uploads/16/Inside-Out-Sadness-PNG-Photo.png",
    },
    {
      name: "AmirSaed Haftbaradaran",
      role: "Frontend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/c2047868-eb3f-45a9-84ac-a12510bfedd9/dh927ca-3228f172-f00e-4d22-a78a-7e372b547cf3.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2MyMDQ3ODY4LWViM2YtNDVhOS04NGFjLWExMjUxMGJmZWRkOVwvZGg5MjdjYS0zMjI4ZjE3Mi1mMDBlLTRkMjItYTc4YS03ZTM3MmI1NDdjZjMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0._70PZoiv72w5oAtjEfNw6ctvPS9Ix8pda7T0o7yfmEU",
    },
    {
      name: "Saba Kianoosh",
      role: "Frontend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://www.pngall.com/wp-content/uploads/16/Inside-Out-Anxiety-Transparent.png",
      // image: "https://www.pngall.com/wp-content/uploads/5/Forky-Toy-Story.png",
    },
    {
      name: "Ali Sheikhattar",
      role: "Frontend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/db9ed8c9-b18e-40d7-9b96-eb34d64138e6/dfdyv7o-cb4b3f0e-4269-4bc0-979f-d18ba9ed098f.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2RiOWVkOGM5LWIxOGUtNDBkNy05Yjk2LWViMzRkNjQxMzhlNlwvZGZkeXY3by1jYjRiM2YwZS00MjY5LTRiYzAtOTc5Zi1kMThiYTllZDA5OGYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.xiSJocwicixu59Qx-Vk7eHh9IpSfihtbOIckghUxojs",
    },
    {
      name: "Kian Yari",
      role: "Backend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://www.pngall.com/wp-content/uploads/16/Inside-Out-Joy-PNG-HD-Image.png",
    },
    {
      name: "Mahziar Mirazimi",
      role: "Backend Developer",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euism Lorem ipsum dolor sit amet.",
      linkedin: "unkown",
      telegram: "unkown",
      image: "https://mr.assets.gameloft.com/images/hi-res/section3/minion-bob.png",
    },
  ];

  return (
    <>
    <Header/>
    <div className="team-page">
      <div style={{marginLeft:"-32px"}}>
      </div>
      <div style={{padding:"5%"}}>
      <h1 className="team-title">Our Professional Team</h1>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <ProfileCard
            key={index}
            name={member.name}
            role={member.role}
            description={member.description}
            linkedin={member.linkedin}
            telegram={member.telegram}
            image= {member.image}
          />
        ))}
      </div>
      </div>
    <Footer />

    </div>
  
  
  </>);
};

export default Team;
