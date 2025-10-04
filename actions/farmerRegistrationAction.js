import {
  CHECK_CNIC,
  CHECK_CNIC_SUCCESS,
  CHECK_CNIC_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  CHECK_CNIC_API
} from '../utilities/constants'
import axios from "axios"
import { Platform } from 'react-native';

/* */
var endpoint = BASE_URL_TEST + CHECK_CNIC_API;
var headers = {
  "Content-Type": "application/json",
  "Authorization": "123456",
}


const farmerRegistrationAPI = (cnic) => (
  dispatch => {
    dispatch(checkCnic())
    var data = {
      cnic: cnic
    }

    axios.post(endpoint, data, { headers: headers })
      .then(json => {
        // console.log("Get Farmer api then" + JSON.stringify(json.data));
        dispatch(checkCnicSuccess(json.data))
      })
      .catch(error => {

        dispatch(checkCnicFailure(error.message))
      })
  }
)

const checkCnic = () => ({
  type: CHECK_CNIC
})

const checkCnicSuccess = (data) => ({
  type: CHECK_CNIC_SUCCESS,
  loading: false,
  data: data
})

const checkCnicFailure = (error) => ({
  type: CHECK_CNIC_FAILURE,
  loading: false,
  error: error
})

export default farmerRegistrationAPI
