import {io} from "socket.io-client"

class WebSocketService
{
    ConnectToWebSocket=(token:string)=>{

        const http = `https://freediscussion.liara.run`;
        
        const socket = io(http, {
          
          transports: ["websocket"], 
          
          path:`/ws/notifications/${token}/`
      
        });

        socket.on("message", (message: any) => {
            console.log("Message received from WebSocket:", message);
          });
        
      }
}

export default new WebSocketService