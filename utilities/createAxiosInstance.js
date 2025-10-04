import axios from 'axios';
const createAxiosInstance = axios.create({
    headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        'Authorization': '',
        'Accept': 'application/json'
    }
});
export default createAxiosInstance;