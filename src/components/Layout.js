import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = ({ name }) => {
  return (
    <div className="layout-container">
      {/* Left-side Dashboard */}
      <div className="dashboard">
        <h3>{name || "Guest"}'s Dashboard</h3>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/product">Product</a></li>
        </ul>
      </div>

      {/* Right-side Content Area */}
      <div className="content-container">
        {/* The content of the page will be rendered here */}
        <Outlet /> {/* This will render the component based on the route */}
      </div>
    </div>
  );
};

export default Layout;
