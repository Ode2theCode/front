import React from 'react';
import './ErrorPage.css';
import errorpng from "./images.png"
import error500png from "./images1-removebg-preview.png"

const Error403: React.FC = () => {
  return (
    <div className="error-container">
         <img src={errorpng} alt="Error 403" className="error-image-main" />
         <h1>خطای ۴۰۳ - ممنوع</h1>
      <p>شما اجازه دسترسی به این صفحه را ندارید.</p>
      <img src={error500png} alt="Error 403" className="error-image" />
    </div>
  );
};

export default Error403;