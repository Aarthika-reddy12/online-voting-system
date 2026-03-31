import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:9090/api/candidate"
});

export default API;