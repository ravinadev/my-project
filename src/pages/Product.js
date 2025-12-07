import { useState } from "react";
const Product = ({ id, product, onNavigate }) => {
  const isEditing = !!product;
  console.log(product, "i am product");

  const [data, setData] = useState({
    productName: product?.productName || "",
    customerName: product?.customerName || "",
    orderDate: product?.orderDate || "",
    orderStatus: product?.orderStatus || "",
    phoneNumber: product?.phoneNumber || ""
  });
  const { productName, customerName, orderDate, orderStatus ,phoneNumber} = data;
  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    if (isEditing) {
      e.preventDefault();
      const requestOptions = {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      };

      fetch(
        `http://localhost:8000/api/updateorder/${product._id}`,
        requestOptions
      )
        .then((response) => response.json())
        .then((result) => console.log(result))
        .catch((error) => console.error(error));

      console.log("Updating product:", product);
    } else {
      e.preventDefault();

      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        productName: productName,
        customerName: customerName,
        orderDate: orderDate,
        orderStatus: orderStatus,
        phoneNumber:phoneNumber,
        postedBy: id,
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };

      fetch("http://localhost:8000/api/orders", requestOptions)
        .then((response) => response.text())
        .then((result) => console.log(result))
        .catch((error) => console.error(error));

      setData({
        productName: "",
        customerName: "",
        orderDate: "",
        phoneNumber:"",
        orderStatus: "",
      });

      console.log("Creating new product");
    }
    onNavigate("view");
  };

  return (
    <div>
      <h2>{isEditing ? "Edit Product" : "Create Product"}</h2>

      <form onSubmit={handleSubmit}>
        
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter customer name"
            value={customerName}
            name="customerName"
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter product name"
            name="productName"
            value={productName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Order Date</label>
          <input
            type="date"
            className="form-control"
            value={orderDate}
            name="orderDate"
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">phoneNumber</label>
          <input
            type="text"
            className="form-control"
            value={phoneNumber}
            name="phoneNumber"
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Order Status</label>
          <select
            className="form-control"
            name="orderStatus"
            value={orderStatus}
            onChange={handleChange}
            required
          >
            <option value="" disabled selected>
              Select status
            </option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Canceled">Canceled</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Update" : "Create"} order
        </button>
      </form>
    </div>
  );
};
export default Product;
