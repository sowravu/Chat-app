import { useState } from "react"
import type { FormEvent } from "react"
import axios from "axios"
import AuthLayout from "../components/AuthLayout"
import { LOGIN } from "../services/api"


const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage("")
    setSuccessMessage("")

    try {
      const res = await LOGIN({ email, password })
      setSuccessMessage(res.data?.message || "Login API called successfully.")
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiMessage =
          (error.response?.data as { error?: string; message?: string } | undefined)?.error ||
          (error.response?.data as { error?: string; message?: string } | undefined)?.message
        setErrorMessage(apiMessage || error.message || "Login request failed.")
      } else {
        setErrorMessage("Unexpected error while calling login API.")
      }
    }
  }

  return (
    <AuthLayout
      sideLabel="Team Workspace"
      sideTitle="Welcome Back"
      sideDescription="Log in to continue your chats, projects, and updates in one place."
      sideHighlights={[
        "Real-time messaging for your whole team",
        "Secure authentication with quick access",
        "Simple dashboard that stays focused",
      ]}
      title="Sign In"
      description="Enter your account details to continue."
      footerText="New here?"
      footerLinkLabel="Create account"
      footerLinkTo="/signup"
    >
      <form className="auth-form" onSubmit={handleLogin}>
        <label className="auth-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="auth-label" htmlFor="password">
          Password
        </label>
        <div className="auth-input-wrap">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            className="auth-inline-action"
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="auth-row">
          <label className="auth-checkbox-row" htmlFor="remember-me">
            <input id="remember-me" type="checkbox" />
            Remember me
          </label>
          <button type="button" className="auth-link">
            Forgot password?
          </button>
        </div>

        <button type="submit" className="auth-submit">
          Login
        </button>

        {errorMessage ? (
          <p style={{ color: "#b42318", margin: "0.5rem 0 0", fontSize: "0.9rem" }}>{errorMessage}</p>
        ) : null}

        {successMessage ? (
          <p style={{ color: "#117864", margin: "0.5rem 0 0", fontSize: "0.9rem" }}>{successMessage}</p>
        ) : null}
      </form>
    </AuthLayout>
  )
}

export default Login
