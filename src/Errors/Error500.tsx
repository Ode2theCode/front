import React from 'react';
import './ErrorPage.css';
import errorpng from "./images.png"
import error500png from "./images1-removebg-preview.png"

const Error500: React.FC = () => {
  return (
    
    <div className="error-container">
     <img src={errorpng} alt="Error 500" className="error-image-main" />
     <h1>خطای ۵۰۰ - خطای داخلی سرور</h1>
      <p>متأسفیم، مشکلی در سرور رخ داده است.</p>
     <img src={error500png} alt="Error 500" className="error-image" />

    </div>
    
  );
};

export default Error500;