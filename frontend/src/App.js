import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './LOGIN';    // 수정: ./components/Login 에서 ./LOGIN 으로
import Register from './REGISTER'; // 수정: ./components/Register 에서 ./REGISTER 으로
import MainPage from './MAIN'; // 수정: ./components/Register 에서 ./REGISTER 으로
import Consultant from './AiConsultant';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/consultant" element={<Consultant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;