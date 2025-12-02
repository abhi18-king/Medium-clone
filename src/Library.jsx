import React, { useEffect, useState } from 'react'
import "./Library.css"
import Sidebar from './Sidebar'
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { IoBookmark } from "react-icons/io5"

const Library = () => {
    var [data, setData] = useState([])

    async function fetchData() {
        var result = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/Library")
        var myResult = await result.json()
        setData(myResult)
        localStorage.setItem("savedCount", myResult.length)
    }

    useEffect(() => {
        fetchData()
    }, [])

    async function removeItem(id) {
        toast.info("Removed from Library ❌")
        await fetch(`https://69281b5cb35b4ffc5014433a.mockapi.io/Library/${id}`, {
            method: "DELETE"
        })
        fetchData() // Refresh list
    }

    return (
        <div className="library-container">
            <ToastContainer />

            <Sidebar />

            <h1 className="library-title">Saved Stories</h1>

            <div className="library-list">
                {
                    data.length > 0 ? (
                        data.map((item) => (
                            <div className="library-card" key={item.id}>
                                <h2 className="library-card-title">{item.myTitle}</h2>
                                <p className="library-card-desc">{item.myDescription}</p>

                                {/* Remove button */}
                                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                                    <IoBookmark className="remove-icon" /> Remove
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="empty-text">No saved stories yet 😕</p>
                    )
                }
            </div>
        </div>
    )
}

export default Library
