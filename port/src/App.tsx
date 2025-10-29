import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { Home } from './pages/home';
import {Than } from './pages/thank'
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <div >
      <BrowserRouter>
        <ToastContainer />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/thank" element={<Than/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
