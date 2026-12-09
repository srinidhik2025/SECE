import axios from "axios"

const API = axios.create({
  baseURL: 'https://sece-vjk0.onrender.com',
  withCredentials: true,
})
export default API