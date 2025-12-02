import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import "./Stats.css"
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from "recharts";

const Stats = () => {

  var [blogs, setBlogs] = useState([])
  var [library, setLibrary] = useState([])

  async function fetchBlogs() {
    var res = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/blog")
    var data = await res.json()
    setBlogs(data)
  }

  async function fetchLibrary() {
    var res = await fetch("https://69281b5cb35b4ffc5014433a.mockapi.io/Library")
    var data = await res.json()
    setLibrary(data)
  }

  useEffect(() => {
    fetchBlogs()
    fetchLibrary()
  }, [])

  var savedCount = library.length
  var notSavedCount = blogs.length - library.length

  // Pie chart data
  var pieData = [
    { name: "Saved", value: savedCount },
    { name: "Not Saved", value: notSavedCount }
  ]

  var colors = ["#111", "#777"]

  // Bar chart data: title vs description word count
  var barData = blogs.map(b => ({
    title: b.myTitle.split(" ").slice(0, 2).join(" "),
    words: b.myDescription.split(" ").length
  }))

  return (
    <div className="stats-container">
      <Sidebar />

      <div className="stats-content">

        <h1 className="stats-heading">Stats</h1>
        <p className="stats-subtext">Your writing analytics and performance overview.</p>

        {/* Cards */}
        <div className="stats-grid">

          <div className="stats-card">
            <h2 className="stat-number">{blogs.length}</h2>
            <p className="stat-label">Total Blogs</p>
          </div>

          <div className="stats-card">
            <h2 className="stat-number">{savedCount}</h2>
            <p className="stat-label">Saved to Library</p>
          </div>

        </div>

        {/* Charts Section */}
        <div className="charts-container">

          {/* Pie Chart */}
          <div className="chart-card">
            <h3 className="chart-title">Saved vs Not Saved</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="chart-card">
            <h3 className="chart-title">Words per Blog</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="title" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="words" fill="#111" />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Stats
