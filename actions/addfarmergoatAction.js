import {
  ADD_FARMERGOAT,
  ADD_FARMERGOAT_SUCCESS,
  ADD_FARMERGOAT_FAILURE,
  BASE_URL_TEST,
  ADD_FARMERGOAT_API
} from '../utilities/constants'

import axios from "axios"

var endpoint = BASE_URL_TEST + ADD_FARMERGOAT_API;
var headers = {
  "Authorization": "123456",
}

const addfarmergoatAPI = (user_data, goat_data) => (
  dispatch => {
    dispatch(addFarmerImage())
    console.log("🚀 ===========> addfarmergoatAPI  user_data:", user_data)
    let users = user_data;
    users.forEach(function (v) {

      delete v.fakeID
      delete v.timestamp
      if ("lot" in v) {
        v.lot.forEach(function (v) {
          v.animals.forEach(function (v) {
            delete v.farmer_id

            delete v.goat_pic
          });
        });

      }
    });
    var data = {
      user_data: users
    }
    console.log("🚀 ===========> addfarmergoatAPI  endpoint:", endpoint)
    console.log("Testing users -> ", JSON.stringify(users))
    axios.post(endpoint, data, { headers: headers })
      .then(json => {
        console.log("in then part: > addfarmergoatagent" + JSON.stringify(json.data));
        dispatch(addFarmerImageSuccess(json.data))
      })
      .catch(error => {
        console.log("Date: err:" + error);
        dispatch(addFarmerImageFailure(error.message))
      })
  }
)

const addFarmerImage = () => ({
  type: ADD_FARMERGOAT
})

const addFarmerImageSuccess = (data) => ({
  type: ADD_FARMERGOAT_SUCCESS,
  loading: false,
  data: data
})

const addFarmerImageFailure = (error) => ({
  type: ADD_FARMERGOAT_FAILURE,
  loading: false,
  error: error
})

export default addfarmergoatAPI
