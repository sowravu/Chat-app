import { useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import AuthLayout from "../components/AuthLayout"

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Form Data:", formData)
    alert("Signup Successful!")
  }

  return (
    <AuthLayout
      sideLabel="Get Started"
      sideTitle="Build Your Chat Space"
      sideDescription="Create your account and start collaborating with your team instantly."
      sideHighlights={[
        "Create channels for every project",
        "Invite teammates in seconds",
        "Stay aligned with clean communication",
      ]}
      title="Create Account"
      description="Set up your profile to start using the app."
      footerText="Already have an account?"
      footerLinkLabel="Login"
      footerLinkTo="/"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-label" htmlFor="name">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          className="auth-input"
          placeholder="Enter your full name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <label className="auth-label" htmlFor="signup-email">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          name="email"
          className="auth-input"
          placeholder="you@example.com"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <label className="auth-label" htmlFor="signup-password">
          Password
        </label>
        <div className="auth-input-wrap">
          <input
            id="signup-password"
            type={showPassword ? "text" : "password"}
            name="password"
            className="auth-input"
            placeholder="Create a password"
            required
            value={formData.password}
            onChange={handleChange}
          />
          <button
            className="auth-inline-action"
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button type="submit" className="auth-submit">
          Sign Up
        </button>
      </form>
    </AuthLayout>
  )
}

export default Signup
