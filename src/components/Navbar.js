
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ name, setName }) => {
  const navigate = useNavigate();

  const logout = async () => {
    await fetch('http://localhost:8000/api/logout', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    });
    setName('');  
    navigate('/');  
  };

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark mb-0">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          Home
        </Link>

        <div className="collapse navbar-collapse" id="navbarCollapse">
          <ul className="navbar-nav ms-auto mb-2 mb-md-0">
            {name === '' ? (
              <>
                <li className="nav-item">
                  <Link to="/" className="nav-link" aria-current="page">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="nav-link" aria-current="page">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button className="btn btn-primary" onClick={logout}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

