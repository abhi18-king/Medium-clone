import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from './Home'
import Write from './Write'
import Library from './Library'
import Profile from './Profile'
import Stats from './Stats'
import Stories from './Stories'
import "./App.css"
import Update from './Update'

function App() {

  var appTitle = "Medium Clone"   

  return (
    <div className="app-container">
      <BrowserRouter>

        <header className="navbar">
          <div className="logo">{appTitle}</div>

          <nav className="nav-menu">
            <Link to="/">Home</Link>
            <Link to="/write">Write</Link>
            <Link to="/library">Library</Link>
            <Link to="/stories">Stories</Link>
            <Link to="/stats">Stats</Link>
            <Link to="/profile" className="profile-btn">Profile</Link>
          </nav>
        </header>

        <main className="content-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/write" element={<Write />} />
            <Route path="/library" element={<Library />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/update/:id" element={<Update />} />
            
          </Routes>
        </main>

      </BrowserRouter>
    </div>
  )
}

export default App
