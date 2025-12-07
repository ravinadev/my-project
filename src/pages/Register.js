import React, { use, useState } from "react";
import {  useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[login ,setLogin] = useState(false)
  const navigate = useNavigate()
  
  const submit = async (e) => {
    e.preventDefault();

     await fetch("http://localhost:8000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
      
    });
    setLogin(true)
    
  };
 
  //   e.preventDefault();
  //   try {
  //     const response = await fetch("http://localhost:8000/api/register", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ name, email, password }),
  //     });
  
  //     if (!response.ok) {
  //       throw new Error(`HTTP error! status: ${response.status}`);
  //     }
  
  //     const content = await response.json();
  //     console.log(content, "i am content");
  //     setName("");
  //     setEmail("");
  //     setPassword("");
     
  //   } catch (error) {
  //     console.error("Error submitting form:", error);
  //   }
  // };
  
  if(login){
  navigate('/')
  }
  return (
    <div>
      <main className="form-signin w-25 m-auto border p-4 mt-5">
        <form onSubmit={submit}>
          <h1 className="h3 mb-3 fw-normal">Register</h1>
          <div>
            <input
              className="form-control mb-3"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit">
            Submit
          </button>
        </form>
      </main>
    </div>
  );
};

export default Register;




