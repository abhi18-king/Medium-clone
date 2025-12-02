import React, { useEffect, useState, useRef } from 'react'
import "./Profile.css"
import Sidebar from './Sidebar'

function Profile() {

  var [blogs, setBlogs] = useState([])
  var [library, setLibrary] = useState([])

  var [userName, setUserName] = useState("DAMERLA ABHILASH")
  var [bio, setBio] = useState("Writer | Thinker | Storyteller")
  var [profileImage, setProfileImage] = useState(localStorage.getItem("profileImage") || "")
  
  var [currentIndex, setCurrentIndex] = useState(null) // Modal State

  var fileInputRef = useRef(null)

  var initials = userName.split(" ").map(word => word[0]).join("").toUpperCase()

  async function fetchBlogs() {
    var res = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/blog")
    setBlogs(await res.json())
  }

  async function fetchLibrary() {
    var res = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/Library")
    setLibrary(await res.json())
  }

  useEffect(() => {
    fetchBlogs()
    fetchLibrary()
  }, [])

  function openModal(index) {
    setCurrentIndex(index)
    document.body.style.overflow = "hidden"
  }

  function closeModal() {
    setCurrentIndex(null)
    document.body.style.overflow = "auto"
  }

  function handleProfileImage(e) {
    var file = e.target.files[0]
    if (!file) return;

    var reader = new FileReader()
    reader.onload = () => {
      setProfileImage(reader.result)
      localStorage.setItem("profileImage", reader.result)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="profile-container">

      <Sidebar />

      <div className="profile-content">

        {/* Avatar */}
        <div
          className="profile-icon"
          onClick={() => fileInputRef.current.click()}
          style={{
            backgroundImage: profileImage ? `url(${profileImage})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          {!profileImage && initials}
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleProfileImage}
          style={{ display: "none" }}
        />

        {/* Name & Bio */}
        <h1 className="profile-title">{userName}</h1>

        <p className="profile-bio">{bio}</p>

        <p className="profile-bio secondary-bio">
          Passionate writer who loves to share ideas about technology, creativity and modern life.
        </p>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-box">
            <h3>{blogs.length}</h3>
            <p>Blogs</p>
          </div>

          <div className="stat-box">
            <h3>{library.length}</h3>
            <p>Saved</p>
          </div>
        </div>

        {/* Blogs Section */}
        <h2 className="section-title">Published Blogs</h2>

        <div className="profile-blogs">
          {blogs.length > 0 ? (
            blogs.map((item, index) => (
              <div className="blog-card" key={item.id} onClick={() => openModal(index)}>
                <h3 className="blog-title">{item.myTitle}</h3>
                <p className="blog-desc">
                  {item.myDescription.length > 110
                    ? item.myDescription.substring(0, 110) + "..."
                    : item.myDescription}
                </p>
              </div>
            ))
          ) : (
            <p className="no-blogs">You haven't posted any blogs yet.</p>
          )}
        </div>

      </div>

      {/* FULL BLOG MODAL */}
      {currentIndex !== null && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✖</button>

            <h2 className="modal-title">{blogs[currentIndex].myTitle}</h2>
            <p className="modal-desc">{blogs[currentIndex].myDescription}</p>
          </div>
        </div>
      )}

    </div>
  )
}

export default Profile
