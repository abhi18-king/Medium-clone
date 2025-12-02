import React, { useEffect, useState } from 'react'
import "./Home.css"
import { FaPencilAlt } from "react-icons/fa";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const Home = () => {

    var [data, setData] = useState([])
    var [library, setLibrary] = useState([])
    var [loading, setLoading] = useState(true)
    var [showOptions, setShowOptions] = useState(null)
    var [searchText, setSearchText] = useState("")

    var navigate = useNavigate()

    function functionNav() {
        navigate("/write")
    }

    async function fetchBlog() {
        setLoading(true)
        var result = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/blog")
        setData(await result.json())
        setLoading(false)
    }

    async function fetchLibrary() {
        var res = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/Library")
        var json = await res.json()
        setLibrary(json)
        localStorage.setItem("savedCount", json.length)
    }

    useEffect(() => {
        fetchBlog()
        fetchLibrary()
    }, [])

    function isSaved(item) {
        return library.some(l => l.myTitle === item.myTitle)
    }

    async function toggleBookmark(item, e) {
        e.stopPropagation()
        var exists = library.find(l => l.myTitle === item.myTitle)

        if (!exists) {
            toast.success("Saved to Library 📚")
            await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/Library", {
                method: "POST",
                headers: { "content-Type": "application/json" },
                body: JSON.stringify(item)
            })
        } else {
            toast.info("Removed ❌")
            await fetch(`https://69281b5cb35b4ffc5014433a.mockapi.io/Library/${exists.id}`, {
                method: "DELETE"
            })
        }
        fetchLibrary()
    }

    function handleEdit(id) {
        navigate(`/update/${id}`)
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this story?")) return
        await fetch(`https://69281b5cb35b4ffc5014433a.mockapi.io/blog/${id}`, {
            method: "DELETE"
        })
        toast.success("Deleted Successfully")
        setData(data.filter(item => item.id !== id))
    }

    const filteredData = data.filter(item =>
        item.myTitle.toLowerCase().includes(searchText.toLowerCase())
    )

    return (
        <div className="home-container">
            <ToastContainer />
            <Sidebar />

            <div className="write-btn" onClick={functionNav}>
                <FaPencilAlt />
            </div>

            <div className="feed-container">

                {/* Header Row */}
                <div className="feed-header">
                    <h1 className="home-heading">Latest Stories</h1>

                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search stories..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                {loading ? (
                    [...Array(4)].map((_, i) => <div key={i} className="shimmer-card"></div>)
                ) : (
                    filteredData.map((item, index) => (
                        <div
                            className="post-card"
                            key={item.id}
                            onClick={() => setShowOptions(showOptions === index ? null : index)}
                        >
                            <h2 className="post-title">{item.myTitle}</h2>
                            <p className="post-desc">{item.myDescription}</p>

                            <button
                                className={`save-btn ${isSaved(item) ? "saved-animate" : ""}`}
                                onClick={(e) => toggleBookmark(item, e)}
                            >
                                {isSaved(item) ? <IoBookmark /> : <IoBookmarkOutline />}
                            </button>

                            {showOptions === index && (
                                <div className="edit-delete-container">
                                    <button className="edit-btn" onClick={(e) => { e.stopPropagation(); handleEdit(item.id); }}>
                                        ✎ Edit
                                    </button>
                                    <button className="delete-btn" onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}>
                                        🗑 Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}

                {!loading && filteredData.length === 0 && (
                    <p className="no-result">No stories found…</p>
                )}

            </div>
        </div>
    )
}

export default Home
