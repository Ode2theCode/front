import React from 'react';
import './ErrorPage.css';
import errorpng from "./images.png"
import error500png from "./images1-removebg-preview.png"

const Error401: React.FC = () => {
  return (
    <div className="error-container">
        <img src={errorpng} alt="Error 401" className="error-image-main" />
        <h1>خطای ۴۰۱ - دسترسی غیرمجاز</h1>
      <p>برای دسترسی به این صفحه باید وارد شوید.</p>
      <img src={error500png} alt="Error 401" className="error-image" />
    </div>
  );
};

export default Error401;