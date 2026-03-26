import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api"

const API = axios.create({
  baseURL: API_BASE_URL,
})

type LoginPayload = {
  email: string
  password: string
}

export const LOGIN = (data: LoginPayload) => {
  return API.post("/auth/login", data)
}
