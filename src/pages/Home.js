

import React, { useState } from "react";
import Product from "./Product"; // Create or Update Component
import ViewProduct from "./Viewproduct"; // View Products Component

const Home = ({ name, id }) => {
  const [currentPage, setCurrentPage] = useState("view"); // Default to View page
  const [selectedProduct, setSelectedProduct] = useState(null); // To hold the product to edit or view

  // Function to handle navigation
  const navigateTo = (page, product = null) => {
    setSelectedProduct(product); // Set the product for edit/view if needed
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "create":
        return (
          <Product
            id={id}
            onNavigate={(page) => navigateTo(page)} // Navigate back after creation
          />
        );
      case "edit":
        return (
          <Product
            id={id}
            product={selectedProduct} // Pass selected product for editing
            onNavigate={(page) => navigateTo(page)} // Navigate back after editing
          />
        );
      case "view":
        return (
          <ViewProduct
            id={id}
            onEdit={(product) => navigateTo("edit", product)} // Navigate to edit page
          />
        );
      default:
        return <p>Please select an option from the dashboard.</p>;
    }
  };

  return (
    <div className="container">
      {/* Left-side Dashboard */}
      <div className="dashboard">
        <h3 className="text-light text-capitalize py-3">
          Hi {name || "Guest"}, Welcome to your Dashboard
        </h3>
        <ul>
          <li>
            <button
              onClick={() => navigateTo("create")}
              className="btn btn-link text-light text-decoration-none"
            >
              Create Orders
            </button>
          </li>
          <li>
            <button
              onClick={() => navigateTo("view")}
              className="btn btn-link text-light text-decoration-none"
            >
              View Orders
            </button>
          </li>
        </ul>
      </div>

      {/* Centered Content Area */}
      <div className="content-container">{renderPage()}</div>
    </div>
  );
};

export default Home;
