import React, { useEffect, useState } from 'react'
import "./Stories.css"
import Sidebar from './Sidebar'

const Stories = () => {

    var [data, setData] = useState([])
    var [currentIndex, setCurrentIndex] = useState(null)

    async function fetchData() {
        var result = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/blog")
        setData(await result.json())
    }

    useEffect(() => {
        fetchData()
    }, [])

    function openModal(index) {
        setCurrentIndex(index)
        document.body.style.overflow = "hidden" // Disable background scrolling
    }

    function closeModal() {
        setCurrentIndex(null)
        document.body.style.overflow = "auto"
    }

    function nextStory() {
        if (currentIndex < data.length - 1) {
            setCurrentIndex(currentIndex + 1)
        }
    }

    function prevStory() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1)
        }
    }

    return (
        <div className="stories-container">

            <Sidebar />

            <h1 className="stories-title">Your Stories</h1>

            <div className="stories-list">
                {data.map((item, index) => (
                    <div className="story-card" key={item.id} onClick={() => openModal(index)}>
                        <h2 className="story-title">{item.myTitle}</h2>

                        <p className="story-desc">
                            {item.myDescription.length > 100 
                                ? item.myDescription.substring(0, 100) + "..." 
                                : item.myDescription}
                        </p>

                    </div>
                ))}
            </div>

            {/* Modal */}
            {currentIndex !== null && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

                        <button className="close-btn" onClick={closeModal}>✖</button>

                        <h2 className="modal-title">{data[currentIndex].myTitle}</h2>
                        <p className="modal-desc">{data[currentIndex].myDescription}</p>

                        <div className="nav-buttons">
                            <button 
                                disabled={currentIndex === 0}
                                onClick={prevStory}>
                                ⟨ Prev
                            </button>

                            <button 
                                disabled={currentIndex === data.length - 1}
                                onClick={nextStory}>
                                Next ⟩
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default Stories
