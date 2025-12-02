import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Update.css"; // 👈 Add CSS file import

var Update = () => {
  var { id } = useParams();
  var navigate = useNavigate();
  var [title, setTitle] = useState("");
  var [description, setDescription] = useState("");

  async function fetchSingleBlog() {
    var res = await fetch(`https://69281b5cb35b4ffc5014433a.mockapi.io/blog/${id}`);
    var data = await res.json();
    setTitle(data.myTitle);
    setDescription(data.myDescription);
  }

  useEffect(() => {
    fetchSingleBlog();
  }, []);

  async function handleUpdate() {
    var updatedBlog = {
      myTitle: title,
      myDescription: description,
    };

    var res = await fetch(
      `https://69281b5cb35b4ffc5014433a.mockapi.io/blog/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedBlog),
      }
    );

    if (res.ok) {
      toast.success("Updated Successfully! ✔");
      setTimeout(() => navigate("/"), 1500);
    } else {
      toast.error("Update Failed ❌");
    }
  }

  return (
    <div className="update-container">
      <ToastContainer />

      <div className="update-box">

        <h2>Edit Story</h2>

        <input
          className="update-input"
          type="text"
          value={title}
          placeholder="Story Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="update-textarea"
          value={description}
          placeholder="Write your story..."
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button className="update-btn" onClick={handleUpdate}>
          Publish Changes
        </button>

        <button className="cancel-btn" onClick={() => navigate("/")}>
          Cancel
        </button>

      </div>
    </div>
  );
};

export default Update;
