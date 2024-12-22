import { useEffect, useState } from 'react'
import styles from "./CreatGroup.module.scss";
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import { Alert, Button } from '@mui/material';
import locationService from '../services/location-service';
import apiClient from '../services/api-client';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


interface locationProp
{
    neighborhoods:string
}
 
function CreatGroup() {
    const[popupopen,setPopupOpen]=useState(false)
    const[Title,setTitle]=useState("");
    const[Level,setLevel]=useState("A1")
    const[Notice,setNotice]=useState("");
    const[Location,setLocation]=useState("");
    const[Link,setLink]=useState('');
    const[locations,setLocations]=useState<locationProp[]>([])
    const[URLError,setURLError]=useState("");
    const[NameError,setNameError]=useState("");
    const navigate=useNavigate();

    useEffect(() => {
        locationService
        .Getneighborhoods()
        .then((res) => setLocations(res.data))
        .catch((err) => {
            console.log(err.message);
        });
    
    }, []);  
    

    
    const CreatGroup=()=>{
        const newGroup={
            title:Title,
            description:Notice,
            level:Level,
            neighborhood:Location,
            meeting_url:Link,
        }

        apiClient.post("/groups/create/",newGroup,{
            headers:{
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            }
        })
         .then(res=>{console.log(res.data),setURLError(""),setNameError(""), navigate(`/main-group-window/${Title}`);})
         .catch(err=>{console.log(err); 
            if(err.response&& err.response.data){
                if (err.response.data["meeting_url"] && Array.isArray(err.response.data["meeting_url"]))
                {
                    setURLError(err.response.data["meeting_url"]?.[0]);
                    
                    toast.error("Invalid URL")
                    setNameError("");
                }
                else{
                    
                    
                    setURLError("");
                    if (Title!="")
                    {
                        setNameError(err.response.data.toString());
                        toast.error("Group Title Already exists")
                    }
                    else{
                        toast.error("Name field may not be blanck.")
                    }
                }
            }
         });
    }

  return (
    
    <div>
        <ToastContainer  position="bottom-right" newestOnTop={true} role="alert" limit={1}/>
        <button className={styles.btn} style={{width:"120px"}} onClick={()=>setPopupOpen(true)}>Create Group </button>
        <Popup contentStyle={{ width: '500px' ,height:"570px",marginTop:"80px",borderRadius:"30px",padding:"18px"}} position="center center" open={popupopen} onClose={() => setPopupOpen(false)}>
            <button style={{padding:"0px",width:"20px",height:"20px"}}  className="btn-close" aria-label="Close" onClick={() =>{ setPopupOpen(false)}}></button>
            <div className={styles.formGroup}>
                <label htmlFor='Name' className={styles.label}>Group Name</label>
                <input value={Title} onChange={(e)=>setTitle(e.target.value)} id="Name" className={styles.input}></input>            
                
            </div>
            <div className={styles.formGroup}>
                <label htmlFor='Notice' className={styles.label}>Notice board</label>
                <input id="Notice" value={Notice} onChange={(e)=>setNotice(e.target.value)} className={styles.input}></input>
            </div>
            <div className={styles.formGroup}>
                <label className={styles.label}>Select group level</label>
                <select value={Level} onChange={e=>setLevel(e.target.value)} className={styles.input}>
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                    <option value="C1">C1</option>
                    <option value="C2">C2</option>
                </select>
            </div>
            <div className={styles.formGroup}>
                <label className={styles.label}>Select your location</label>
                <select value={Location} onChange={e=>setLocation(e.target.value)} className={styles.input}>
                <option key={0} value={""}></option>
                   {locations.map((loc)=>(
                    <option key={Math.random()} value={loc.neighborhoods}>{Object.values(loc)}</option>
                   ))}
                </select>
            </div>
            <div className={styles.formGroup}>
                <label htmlFor='Link' className={styles.label}>Enter the link of your online meet</label>
                <input value={Link} onChange={e=>setLink(e.target.value)}  id="Link" className={styles.input}></input>

                
            </div>
            <div>
                <button onClick={
                    CreatGroup
                } className={styles.btn} style={{marginTop:"1px",marginBottom:"25px",marginLeft:"190px",marginRight:"190px",width:"120px"}}>Creat Group</button>
            </div>

        </Popup>
    </div>
  )
}

export default CreatGroup