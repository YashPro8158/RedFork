import React, { useState } from 'react'
import { Link, Outlet, NavLink } from 'react-router-dom'
import "../assets/CssFiles/Profile.css"

export default function Profile({ loginedusername }) {

  return (
    <div className='Profilecontainer'>

      <h1>My Account</h1>
      <p>Home /My Account</p>
      <div className="main_content">
        <div className="left_menubar">
          <div className="topside">
            <div className="profilebox">
              <div className="iconbox">
                <i class="fa-regular fa-user"></i>
              </div>
              <h2>{loginedusername}</h2>
              <p>UserName</p>
            </div>
          </div>
          <div className="bottomside">
            <ul>
              <li><NavLink to={'/profile'}><i class="fa-regular fa-heart"></i>Read Later</NavLink></li>
              <li><NavLink to={'/profile/setting'}><i class="fa-solid fa-gear"></i>Setting</NavLink></li>
              <li><NavLink to={'/'}><i class="fa-solid fa-right-from-bracket"></i>Logout</NavLink></li>
            </ul>
          </div>
        </div>
        <div className="rightside" style={{ padding: "40px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
