"use client"

import { useState } from "react"
import "./Login.css"

function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [formData, setFormData] = useState({
    name: "", 
    email: "",
    password: "",
    confirmPassword: "", 
    role: "user", 
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (error) setError("")
  }

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
    }))
    if (error) setError("")
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setError("")
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user",
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields")
      setIsLoading(false)
      return
    }

    if (isSignUp && !formData.name) {
      setError("Please enter your name")
      setIsLoading(false)
      return
    }

    if (isSignUp && !formData.confirmPassword) {
      setError("Please confirm your password")
      setIsLoading(false)
      return
    }

    if (isSignUp && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log(`${isSignUp ? "Signup" : "Login"} attempt:`, formData)
      onLogin(formData.role)
    } catch (err) {
      setError(`${isSignUp ? "Signup" : "Login"} failed. Please try again.`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">Spiritual Songs</h1>
          <p className="login-subtitle">
            {isSignUp
              ? "Create an account to start your spiritual journey"
              : "Sign in to continue"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="role-selector">
            <button
              type="button"
              className={`role-btn ${formData.role === "user" ? "active" : ""}`}
              onClick={() => handleRoleChange("user")}
            >
              <div className="role-icon">👤</div>
              <span>User</span>
            </button>
            <button
              type="button"
              className={`role-btn ${formData.role === "admin" ? "active" : ""}`}
              onClick={() => handleRoleChange("admin")}
            >
              <div className="role-icon">⚙️</div>
              <span>Admin</span>
            </button>
          </div>

          {isSignUp && (
            <div className="input-group">
              <label htmlFor="name" className="input-label">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="input-field"
                placeholder="Enter your full name"
                disabled={isLoading}
              />
            </div>
          )}
          <div className="input-group">
            <label htmlFor="email" className="input-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="input-field"
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password" className="input-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="input-field"
              placeholder={isSignUp ? "Create a password (min 6 characters)" : "Enter your password"}
              disabled={isLoading}
            />
          </div>

          {isSignUp && (
            <div className="input-group">
              <label htmlFor="confirmPassword" className="input-label">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="input-field"
                placeholder="Confirm your password"
                disabled={isLoading}
              />
            </div>
          )}
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="loading-spinner"></div>
                {isSignUp ? "Creating Account..." : "Signing In..."}
              </>
            ) : (
              `${isSignUp ? "Create Account" : "Sign In"} as ${formData.role === "admin" ? "Admin" : "User"}`
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isSignUp ? "Already have an account?" : "Don't have an account?"}
            <button type="button" className="toggle-btn" onClick={toggleMode} disabled={isLoading}>
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
