import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="/logo.png" alt="Holstein-logo" className="logo-img" />
      </div>

      <div className="phone">
        <div className="phone-icon">📞</div>
      
        <a href="tel:18002965555" className="phone-number">
        
          1800-296-5555
        </a>
      </div>
    </header>
  );
}

export default Header;
