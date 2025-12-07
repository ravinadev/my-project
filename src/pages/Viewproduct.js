import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const ViewProduct = ({ id, onEdit }) => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/getorder/${id}`);
      if (response.ok) {
        const data = await response.json();
        setOrders(data.filteredProducts);

        console.log(data.filteredProducts, "Fetched Orders");
      } else {
        console.error("Failed to fetch orders:", response.statusText);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (item) => {
    onEdit(item);
    console.log(item, "Edited Item");
  };

  const handleDelete = async (item) => {
    const requestOptions = {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productName: "face cream" }),
    };

    try {
      const response = await fetch(
        `http://localhost:8000/api/deleteorder/${item._id}`,
        requestOptions
      );
      if (response.ok) {
        console.log(await response.text(), "Deleted Successfully");
        fetchUsers();
      } else {
        console.error("Failed to delete the order:", response.statusText);
      }
    } catch (error) {
      console.error("Error deleting the order:", error);
    }
  };

  const filteredProducts = async (status) => {
    try {
      const requestOptions = {
        method: "GET",
        redirect: "follow",
      };
      const response = await fetch(
        `http://localhost:8000/api/filterdata/${status}/${id}`,
        requestOptions
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error filtering products:", error);
    }
  };
  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearch(query);
    const requestOptions = {
      method: "GET",
      redirect: "follow",
    };
    try {
      const response = await fetch(
        `http://localhost:8000/api/search/${query}/${id}`,
        requestOptions
      );
      const data = await response.json();
      console.log("Search response:", data);
      setOrders(data);
    } catch (error) {
      console.error("Error during search:", error);
    }
  };

  const handleMessage = (number) => {
    const message = "Hello"; 
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/91${number}?text=${encodedMessage}`;

    

    
    window.open(url, "_blank");
    console.log(number);
  };

  return (
    <div>
      <h2>View Orders</h2>
      <div className="d-flex justify-content-around">
        <div>
          <button
            onClick={() => filteredProducts("Completed")}
            className="btn btn-primary me-2 mb-2"
          >
            Completed
          </button>
          <button
            onClick={() => filteredProducts("Canceled")}
            className="btn btn-primary me-2 mb-2"
          >
            Canceled
          </button>
          <button
            onClick={() => filteredProducts("Pending")}
            className="btn btn-primary me-2 mb-2"
          >
            Pending
          </button>
          <button onClick={fetchUsers} className="btn btn-primary me-2 mb-2">
            All Data
          </button>
        </div>
        <div>
          <input
            type="date"
            className=" form-control mb-2 "
            value={search}
            onChange={handleSearch}
          />
        </div>
      </div>

      {orders.length === 0 ? (
        <p>No data found</p>
      ) : (
        <table className="table table-striped table-bordered mt-2">
          <thead className="thead-dark">
            <tr>
              <th>Customer Name</th>
              <th>Product Name</th>
              <th>Order Date</th>
              <th>Order Status</th>
              <th>phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((item, index) => (
              <tr key={index}>
                <td>{item.customerName}</td>
                <td>{item.productName}</td>
                <td>{item.orderDate}</td>
                <td>{item.orderStatus}</td>
                <td>{item.phoneNumber}</td>
                <td className="gap-3 d-flex">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                  <FaWhatsapp
                    onClick={() => handleMessage(item.phoneNumber)}
                    className="mt-1 fs-3"
                    style={{  color: "green" }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewProduct;
