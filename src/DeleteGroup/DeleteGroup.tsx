import { useNavigate, useParams } from "react-router-dom"
import style from "./DeleteGroup.module.css"
import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import userService from "../services/user-service";

function DeleteGroup() {
  const[ownerusername,SetOwnerusername]=useState("a");
  const[localusername,setLocalusername]=useState('b');
  const {Title}=useParams();
  const[hidden,Sethidden]=useState(true);
  const navigate=useNavigate();


  const GetGroupInfo = () => {
    apiClient
      .get(`/groups/${Title}/`,{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        SetOwnerusername(res.data.owner_username);
      })
      .catch((err) => {
        console.log(err.message);
      });
  };
  const GetUserInfo = () => {
    userService
      .UserProfileInfo(localStorage.getItem("token") ?? "")
      .then((res) => {
        setLocalusername(res.data.username);
  

      })
      .catch((err) => {
        console.log(err.message);
      });
  };
  
  GetGroupInfo();
  GetUserInfo();
  useEffect(() => {
    if (localusername === ownerusername) {
       Sethidden(false)
    }
    GetUserInfo();
    GetGroupInfo();

  }, [localusername, ownerusername]);
  

  return (
    <div>
        <button  hidden={hidden} className={style.btn} onClick={()=>{
             apiClient.delete(`/groups/${Title}/delete/`,{
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              }).then(()=>{
                navigate("/dashboard")
              }).catch((err)=>{
                console.log(err.message)
              })
        }}>Delete Group</button>
    </div>
  )
}

export default DeleteGroup