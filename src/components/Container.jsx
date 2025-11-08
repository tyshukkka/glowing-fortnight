import React from 'react';
const Container = ({ 
  children, 
  className = '', 
  maxWidth = '1200px',
  padding = '20px'
}) => {
  const containerStyle = {
    maxWidth: maxWidth,
    padding: `0 ${padding}`
  };

  return (
    <div 
      className={`container ${className}`}
      style={containerStyle}
    >
      {children}
    </div>
  );
};
export default Container;