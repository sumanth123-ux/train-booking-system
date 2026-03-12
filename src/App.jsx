import { useState } from 'react'
import './App.css'
import "./Style.css"
// import {BrowserRouter as Route, Router, Routes } from 'react-router-dom'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import SearchTrain from './pages/SearchTrain';
import Passenger from './pages/Passenger';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/profile" element={<Profile/>} />
        <Route path="/search" element={<SearchTrain/>}/>
        <Route path="/passenger" element={<Passenger/>}/>
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/confirm" element={<Confirmation/>}/>
      </Routes>
    </Router>
  )
}

export default App

