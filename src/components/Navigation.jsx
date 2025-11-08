import React from 'react';
import './Navigation.css';
const Navigation = ({ 
  logo = "Hello World App",
  menuItems = [],
  onMenuItemClick 
}) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          {logo}
        </div>
        <ul className="nav-menu">
          {menuItems.map((item, index) => (
            <li key={index} className="nav-item">
              <a 
                href={item.href || '#'}
                className="nav-link"
                onClick={(e) => {
                  if (item.href === '#') {
                    e.preventDefault();
                  }
                  onMenuItemClick && onMenuItemClick(item);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
export default Navigation;