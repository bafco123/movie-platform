import axios from "axios";

const API = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000/api/reviews";

export const getReviews = async () => (await axios.get(API)).data;
export const getReviewById = async (id) => (await axios.get(`${API}/${id}`)).data;
export const addReview = async (payload) => (await axios.post(API, payload)).data;
export const updateReview = async (id, payload) => (await axios.put(`${API}/${id}`, payload)).data;
export const deleteReview = async (id) => (await axios.delete(`${API}/${id}`)).data;
