import {
  GET_NALIST,
  GET_NALIST_SUCCESS,
  GET_NALIST_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  GET_NALIST_API
} from '../utilities/constants'
import axios from "axios"
import { Platform } from 'react-native';

/* */
var endpoint = BASE_URL_TEST + GET_NALIST_API;
var headers = {
  "Content-Type": "application/json",
  "Authorization": "123456",
}


const farmerNaListAPI = (user_id) => (
  dispatch => {
    dispatch(getNaList())
   var data = {
    user_id: user_id, 
     }
     console.log("Get Farmer NA List Request" + JSON.stringify(data));

    axios.post(endpoint, data, { headers: headers })
      .then(json => {
       console.log("Get Farmer NA List then" + JSON.stringify(json.data));
        dispatch(getNaListSuccess(json.data))
      })
      .catch(error => {

        dispatch(getNaListFailure(error.message))
      })
  }
)

const getNaList = () => ({
  type: GET_NALIST
})

const getNaListSuccess = (data) => ({
  type: GET_NALIST_SUCCESS,
  loading: false,
  data: data
})

const getNaListFailure = (error) => ({
  type: GET_NALIST_FAILURE,
  loading: false,
  error: error
})

export default farmerNaListAPI
