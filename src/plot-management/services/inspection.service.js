import axios from 'axios'
const BASE_URL = 'http://localhost:3000/inspections'

export const getInspectionsByPlotId = (plotId) =>
    axios.get(`${BASE_URL}?plotId=${plotId}`).then(res => res.data)

export const registerInspection = (data) =>
    axios.post(BASE_URL, data)
