import React from 'react';
import './ErrorPage.css';
import errorpng from "./images.png"
import error500png from "./images1-removebg-preview.png"

const Error404: React.FC = () => {
  return (
    <div className="error-container">
          <img src={errorpng} alt="Error 403" className="error-image-main" />
          <h1>خطای ۴۰۴ - صفحه پیدا نشد</h1>
      <p>صفحه‌ای که به دنبال آن بودید یافت نشد.</p>
      <img src={error500png} alt="Error 404" className="error-image" />
    </div>
  );
};

export default Error404;