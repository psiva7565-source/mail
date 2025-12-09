import React from 'react'
import './new.css'
const New = () => {
  return (
        <div className="app">
      <div className="login-card">
        <h1 className="title">Login</h1>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input id="username"type="text" placeholder="Enter your name"/>
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="Enter your password"/>
          </div>
          <button type="submit" className="btn"> Login </button>
        <p className="thanks">Thank you</p>
    </div>
   </div>
  )
}

export default New