import React, { useState } from 'react'
import { ToastContainer, toast } from "react-toastify"
import "./Write.css"

function Write() {

  var [title, setTitle] = useState("")
  var [description, setDescription] = useState("")

  async function sendData() {
    if (title.length == 0 && description.length == 0) {
      toast.error("Please fill the details")
    } else {
      var formData = {
        myTitle: title,
        myDescription: description
      }
      var result = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/blog", {
        method: "POST",
        headers: {
          "content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })
      if (result.ok) {
        toast.success("Story Published!")
        setTitle("")
        setDescription("")
      }
    }
  }

  return (
    <div className="write-container">
      <ToastContainer />

      <div className="write-box">
        <input
          type="text"
          placeholder="Title"
          className="write-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          type="text"
          placeholder="Tell your story..."
          className="write-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="publish-btn" onClick={sendData}>
          Publish
        </button>
      </div>

    </div>
  )
}

export default Write
