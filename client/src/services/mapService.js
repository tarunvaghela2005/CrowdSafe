import API from "../api/axios";

export const getReports = () => API.get("/reports");