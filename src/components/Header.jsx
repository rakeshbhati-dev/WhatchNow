import React, { useState } from 'react'
import { NavLink,Link, useNavigate } from 'react-router-dom'

function Header() {

  const navigate=useNavigate()
  const [query,setQuery]=useState()
  function searchHandler(e){
    if(e.key==="Enter"){
      navigate(`search/movie?query=${encodeURIComponent(query.trim())}`)
    }
  }
  return (
    <>
    <div className="navbar bg-base-100 shadow-sm">
   <div className="navbar-start">
    <div className="dropdown">
      <label tabIndex={0} className="btn btn-ghost lg:hidden">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </label>
      <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              <li><NavLink to="popular" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Popular Movies</NavLink></li>
      <li><NavLink to="trending" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Trending Movies</NavLink></li>
      <li><NavLink to="anticipated" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Most Anticipated</NavLink></li>
      <li><NavLink to="" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>My Watchlist</NavLink></li>
      </ul>
    </div>
    <Link to="" className="btn btn-ghost text-xl">WhatchNow</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><NavLink to="popular" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Popular Movies</NavLink></li>
      <li><NavLink to="trending" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Trending Movies</NavLink></li>
      <li><NavLink to="anticipated" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>Most Anticipated</NavLink></li>
      <li><NavLink to="" className={({ isActive }) => isActive ? "text-yellow-500 font-bold" : ""}>My Watchlist</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required placeholder="Search your Movies." onChange={(e)=>setQuery(e.target.value)} onKeyDown={searchHandler}/>
</label>
  </div>
</div>
    </>
  )
}

export default Header