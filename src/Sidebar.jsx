import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { CiHome } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { MdAutoStories } from "react-icons/md";
import { TfiStatsUp } from "react-icons/tfi";
import "./Sidebar.css"


function Sidebar() {

  var navigate = useNavigate()
  var [count, setCount] = useState(localStorage.getItem("savedCount") || 0)


  useEffect(() => {
    var interval = setInterval(() => {
      setCount(localStorage.getItem("savedCount") || 0)
    }, 400)

    return () => clearInterval(interval)
  }, [])

  function navHome() {
    navigate("/")
  }
  function navLibrary() {
    navigate("/library")
  }
  function navProfile() {
    navigate("/profile")
  }
  function navStories() {
    navigate("/stories")
  }
  function navStats() {
    navigate("/stats")
  }

  return (
    <div className="sidebar">

      <h2 className="sidebar-logo">Medium</h2>

      <div className="sidebar-menu">
        <div className="sidebar-item" onClick={navHome}>
          <CiHome className="icon" /> Home
        </div>

        <div className="sidebar-item" onClick={navLibrary}>
          <FaBookmark className="icon" /> Library
          {
            count > 0 && (
              <span className="count-badge">{count}</span>
            )
          }
        </div>

        <div className="sidebar-item" onClick={navProfile}>
          <CgProfile className="icon" /> Profile
        </div>

        <div className="sidebar-item" onClick={navStories}>
          <MdAutoStories className="icon" /> Stories
        </div>

        <div className="sidebar-item" onClick={navStats}>
          <TfiStatsUp className="icon" /> Stats
        </div>
      </div>

    </div>
  )
}

export default Sidebar
