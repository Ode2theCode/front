import React from 'react';
import './ErrorPage.css';
import errorpng from "./images.png"
import error500png from "./images1-removebg-preview.png"

const Error400: React.FC = () => {
  return (
    <div className="error-container">
     <img src={errorpng} alt="Error 400" className="error-image-main" />
      <h1>خطای ۴۰۰ - درخواست نامعتبر</h1>
      <p>متأسفیم، درخواست شما قابل پردازش نیست.</p>
      <img src={error500png} alt="Error 400" className="error-image" />
    </div>
  );
};

export default Error400;