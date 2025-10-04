import {
  GET_FARMER,
  GET_FARMER_SUCCESS,
  GET_FARMER_FAILURE,
  BASE_URL_TEST,
  GET_FARMER_API,
  ASYNC_KEYS,
} from '../utilities/constants';
import axios from 'axios';
import { getValue, setValue } from '../utilities/storageWrapper';

var endpoint = BASE_URL_TEST + GET_FARMER_API;
var headers = {
  'Content-Type': 'application/json',
  Authorization: '123456',
};

const getFarmerAPI = (username, page_no, created_by) => dispatch => {
  dispatch(getFarmer());
  console.log(
    'data is: ' +
      username +
      ', pageNo: ' +
      endpoint +
      ', created_by: ' +
      created_by,
  );

  var data = {
    username: username,
    page_no: page_no,
    created_by: created_by,
  };
  axios
    .post(endpoint, data, {headers: headers})
    .then(async(json) => {
      setValue(ASYNC_KEYS.FARMERS_OFFLINE, JSON.stringify(json.data.data));
      dispatch(getFarmerSuccess(json.data));
    })
    .catch(error => {
      dispatch(getFarmerFailure(error.message));
    });
};

const getFarmer = () => ({
  type: GET_FARMER,
});

const getFarmerSuccess = data => ({
  type: GET_FARMER_SUCCESS,
  loading: false,
  data: data,
});

const getFarmerFailure = error => ({
  type: GET_FARMER_FAILURE,
  loading: false,
  error: error,
});

export default getFarmerAPI;
