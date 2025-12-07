import React, { use } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setName ,setId}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  
  const submit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8000/api/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const userResponse = await fetch("http://localhost:8000/api/user", {
      method: "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });

    const content = await userResponse.json();

    if (content.name) {
      setName(content.name);
      setId(content._id);
      navigate("/home");
    } else {
      console.error("Login failed");
    }
  };

  return (
    <div>
      <main className="form-signin w-25 m-auto border p-4 mt-5">
        <form onSubmit={submit}>
          <h1 className="h3 mb-3 fw-normal">Please sign in</h1>
          <div>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="name@example.com"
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
              required
            />
          </div>

          <button className="btn btn-primary w-100 py-2" type="submit">
            Sign in
          </button>
        </form>
      </main>
    </div>
  );
};

export default Login;
