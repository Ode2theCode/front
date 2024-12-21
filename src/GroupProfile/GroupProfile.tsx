import React, { useEffect, useState } from "react";
import styles from "./GroupProfile.module.scss";
import apiClient from "../services/api-client";
import locationService from "../services/location-service";
import userService from "../services/user-service";
import { useParams } from "react-router-dom";
import {  IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import Popup from "reactjs-popup";


interface GroupProp {
  title: string;
  description: string;
  image:string;
  level: string;
  neighborhood: string;
  meeting_url: URL|null;
  owner_username: string;
  
}

interface LocationProps {
  neighborhoods: string;
}


function GroupProfile() {
  const{Title}=useParams();
  //console.log(Title);
  
  const [Locations, setLocations] = useState<LocationProps[]>([]);

  const [Grouplocation, setGrouplocation] = useState<string>("");
  const [Notice, setnotice] = useState<string>("");
  const [Link, setLink] = useState<URL|undefined>();

  const [ProfileUrl, setProfileUrl] = useState("");
  const [ProfileFile, setProfileFile] = useState<File | null>(null);

  const [buttonText, SetButtonText] = useState("Edit Group Profile");
  const [Disable, SetDisable] = useState(true);
  const [Error, setError] = useState("");
  const [group, setGroup] = useState<GroupProp | null>(null);
  const [level, setLevel] = useState("");
  const[Rerender,setRerender]=useState(false);

  const[ownerusername,SetOwnerusername]=useState("a");
  const[localusername,setLocalusername]=useState('b');
  const[hidden,Sethidden]=useState(true)
  const[profilePopupOpen,setprofilePopupOpen]=useState(false);

    const HandelChangeImage = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setProfileFile(file);
        setProfileUrl(URL.createObjectURL(file));
      }
    };

  const HandelUploadImage=()=>{
      if(!ProfileFile)
      {
          setError("Please select an image before uploading.")
          return;
      }
      const userToken=localStorage.getItem("token")??"";
      const formData=new FormData()
      formData.append("image", ProfileFile);
      formData.append("level",level)      
      apiClient
        .patch(`/groups/${Title}/update/`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${userToken}`,
          },
        })
      .then(res=>{
          setGroup((prevGroup) =>
              prevGroup
                  ? {
                      ...prevGroup,
                      image:res.data.image,

                  }
                  : null
              );
              setProfileUrl(res.data.image)
              setProfileFile(null);
              setRerender(prev=>!prev);
            })
            .catch((err) => {
                console.log(err.message);
                setError(err.message);
              });
  }

  const GetGroupInfo = () => {
    apiClient
      .get<GroupProp>(`/groups/${Title}/`)
      .then((res) => {
        setGroup(res.data);
        setGrouplocation(res.data.neighborhood || "");
        //setTitle(res.data.title);
        setLink(res.data.meeting_url ? new URL(res.data.meeting_url) : undefined);
        setnotice(res.data.description || "");
        setLevel(res.data.level || "");
        setProfileUrl(res.data.image);
        SetOwnerusername(res.data.owner_username);
      })
      .catch((err) => {
        console.log(err.message);
        setError(err.message);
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
    GetUserInfo();
    

  

  useEffect(() => {
    GetGroupInfo();
    locationService
      .Getneighborhoods()
      .then((res) => setLocations(res.data))
      .catch((err) => {
        console.log(err.message);
      });
  }, [Rerender]);
  

  useEffect(()=>{
    if (ownerusername===localusername){
      Sethidden(false)
    }
  })


  const UpdateGroup = (newlocation: string,newlevel: string,newDescription: string,newLink:URL|undefined) => 
    {
    const Updated = {
      //title: newtitle,
      description: newDescription || Notice,
      level: newlevel || level,
      neighborhood: newlocation || Grouplocation,
      meeting_url: newLink?.toString() || null,
    };
    apiClient
      .patch(`/groups/${Title}/update/`, Updated, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        //console.log(res.data)
        setGroup((prevGroup) =>
          prevGroup
            ? {
                ...prevGroup,
                //title: res.data.title,
                level: res.data.level,
                description: res.data.description,
                image:res.data.image,
                neighborhood: res.data.neighborhood,
                meeting_url: res.data.meeting_url,
              }
            : null
        );
        setRerender(prev=>!prev);
        setGrouplocation(res.data.neighborhood);
        //setGrouptitle(res.data.title);
        setLevel(res.data.level);
        setLink(res.data.meeting_url ? new URL(res.data.meeting_url) : undefined);
        setnotice(res.data.description);
        SetDisable(true);
        SetButtonText("Edit Group Profile");
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err.message);
        setError(err.message);
      });
  };

  
  return (
    <div>
      <div className={styles.Font}>
        <div style={ownerusername!==localusername?{height:"600px"}:{height:"720px"}} className={styles.profileCard}>
        <div>
              
              <IconButton hidden={hidden}  onClick={()=>setprofilePopupOpen(true)} style={{position:"absolute",marginLeft:"-65px",backgroundColor:"white",width:"35px",height:"35px",marginTop:"5px",border: "1px solid #b92d2c"}} aria-label="delete" size="large" >
                  <DeleteIcon style={{color:"#b92d2c"}} />
              </IconButton>
              <Popup contentStyle={{position:"absolute",top:"10%",marginLeft:"1220px",width:"300px"}} open={profilePopupOpen} onClose={()=>setprofilePopupOpen(false)} >
                <button  type="button" style={{lineHeight:"45px",marginLeft:"260px",display:"flex" }}  className="btn-close" aria-label="Close" onClick={() =>{ setprofilePopupOpen(false)}}></button>
                <h1 style={{fontSize:"16px",alignItems:"flex-start",lineHeight:"21px"}}>Are you sure you want to delete your profile image?</h1>
                <div style={{justifyContent:"space-evenly",display:"flex"}}>
                      <button className={styles.button2} onClick={()=>{setProfileFile(null);setProfileUrl("");
                      const userToken=localStorage.getItem("token")??"";
                      setprofilePopupOpen(false);
                      const formData=new FormData();
                      formData.append("image", "");
                      formData.append("level",level);     
                      apiClient
                        .patch(`/groups/${Title}/update/`, formData, {
                          headers: {
                            "Content-Type": "multipart/form-data",
                            Authorization: `Bearer ${userToken}`,
                          },
                        })
                      .then(res=>{
                          setGroup((prevGroup) =>
                              prevGroup
                                  ? {
                                      ...prevGroup,
                                      image:res.data.image,
                
                                  }
                                  : null
                              );
                              setProfileUrl(res.data.image)
                              setProfileFile(null);
                              setRerender(prev=>!prev);
                            })
                            .catch((err) => {
                                console.log(err.message);
                                setError(err.message);
                              });
                              }}
                        style={{alignItems:"flex-start",width:"140px",height:"40px"}}>Yes</button>
                      <button className={styles.button1} onClick={()=>setprofilePopupOpen(false)} style={{alignItems:"flex-end",width:"140px",height:"40px",fontWeight:"normal"}}>No</button>
                </div>
              </Popup>
                <img className={styles.Profile} src={ProfileUrl || group?.image} />
          </div>
          <div style={{ height: "8px" }}></div>
          <div>
            <label hidden={hidden}  style={{cursor:"pointer"}} htmlFor="fileInput" className="custom-file-upload" >Change Profile Image</label>
            <input type="file" id="fileInput" accept="image/*" style={{ display: "none" }} onChange={HandelChangeImage} />
            <div style={{ height: "12px" }} />
            <div>
              <button hidden={hidden}  onClick={HandelUploadImage}
                style={{
                  borderRadius: "15px",
                  boxShadow: "0 0 6px #2b3147",
                  fontWeight: "bold",
                }}
                className={styles.btn}
              >
                Upload
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="name" >Group name</label>
            <input id="name" value={Title} className={styles.input}  disabled={true}/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="Notice">Notice board</label>
            <input type="text" id="Notice" value={Notice??""} className={styles.input} onChange={(e) => setnotice(e.target.value)} disabled={Disable}/>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="Group-level">Group Level</label>
            <select id="Group-level" value={level} className={styles.input} onChange={(e) => setLevel(e.target.value)} disabled={Disable}>
              <option value="A1">A1</option>
              <option value="A2">A2</option>
              <option value="B1">B1</option>
              <option value="B2">B2</option>
              <option value="C1">C1</option>
              <option value="C2">C2</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="location"> Location</label>
            <select id="location" value={Grouplocation||""} className={styles.input} onChange={(e) => setGrouplocation(e.target.value)} disabled={Disable}>
              <option key={-10} value={""}></option>
              {Locations.map((loc,index) => (
                <option key={index} value={loc.neighborhoods}>
                  {Object.values(loc)}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="meet">Meet link</label>
            <input type="text" id="meet" value={Link?.toString()||""} onChange={(e)=>setLink(e.target.value ? new URL(e.target.value) : undefined)} className={styles.input} disabled={Disable} />
          </div>
          <button
            hidden={hidden} 
            style={{borderRadius: "15px", marginTop: "12px", boxShadow: "0 0 6px #2b3147",fontWeight: "bold",width: "150px",}}
            className={styles.btn}
            onClick={() => {
              if (buttonText == "Save Changes") {
                UpdateGroup(Grouplocation, level, Notice,Link);
              }
              SetDisable((prev) => !prev);
              SetButtonText(
                buttonText === "Edit Group Profile"
                  ? "Save Changes"
                  : "Edit Group Profile"
              );
            }}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default GroupProfile;
