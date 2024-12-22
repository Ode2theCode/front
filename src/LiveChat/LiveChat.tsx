import React, { useRef, useEffect, useState } from 'react';
import styles from './LiveChat.module.css';

interface Message {
  content: string;
  sender__username: string;
  timestamp: string;
}

const LiveChat = () => {
  const socketRef = useRef<WebSocket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (socketRef.current) return;

    const token = localStorage.getItem("token") ?? "";
    const socket = new WebSocket(`wss://freediscussion.liara.run/ws/chat/group3/${token}/`);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log('WebSocket connection established.');
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
  
        
        if (data.messages) {
          setMessages((prev) => [...prev, ...data.messages]);
        } else if (data.content) {
          setMessages((prev) => [...prev, data]);
        }
      };


    socket.onclose = (event) => {
      console.log('WebSocket connection closed:', event.code, event.reason);
    };

    
  }, []);

  const sendMessage = () => {
    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      console.error('WebSocket is not open.');
      return;
    }

    const messageData = { content: input };
    socketRef.current.send(JSON.stringify(messageData));

    
    setInput("");
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messageBox}>
        {messages.reverse().map((msg, index) => (
          <div key={index} className={styles.message}>
            <strong>{msg.sender__username}</strong>: {msg.content} <span className="timestamp">{new Date(msg.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
      <div className={styles.inputContainer}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
          className="input-field"
        />
        <button onClick={sendMessage} className={styles.sendButton}>
          Send
        </button>
      </div>
    </div>
  );
};

export default LiveChat;
