

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Product from './pages/Product';




function App() {
  const [name, setName] = useState('');
  const [id , setId] = useState('')
  
  
  return (
    <div className="App">
      <BrowserRouter >
        <Navbar name={name} setName={setName} />
        
        <Routes>
        
              <Route path='/home' element={<Home  name={name} id={id}/>}/>
            
          
          <Route path='/home' element={<Home  name={name} id={id}/>}/>
          <Route path="/" element={<Login setName={setName} setId={setId} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product" element={<Product />} />
         
        </Routes>
        
      </BrowserRouter>
    </div>
  );
}

export default App;





