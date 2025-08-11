import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/home/home';
import Navbar from './components/navbar/navbar';
import Packs from './components/packs/packs';
import Pack from './components/pack/pack';
import Reservation from './components/reservation/reservation';
import Profil from './components/profil/profil';
import Login from './components/login/login';
import Signup from './components/signup/signup';
import ResetPassword from './components/resetpassword/resertpassword';
import NewPassword from './components/resetpassword/newPassword';
import Admin from './components/admin/admin';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/packs" element={<Packs />} />
          <Route path="/pack/:id" element={<Pack />} /> 
          <Route path="/reservation/:id" element={<Reservation />} /> 
          <Route path="/profil" element={<Profil />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset" element={<ResetPassword />} />
          <Route path="/newpassword" element={<NewPassword />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
