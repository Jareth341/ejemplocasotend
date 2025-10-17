import axios from 'axios'
const BASE_URL = 'http://localhost:3000/plots'

export const getAllPlots = () => axios.get(BASE_URL)
export const getPlotById = (id) => axios.get(`${BASE_URL}/${id}`)
