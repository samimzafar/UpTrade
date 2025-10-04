import {
  FARMER_DETAIL,
  FARMER_DETAIL_SUCCESS,
  FARMER_DETAIL_FAILURE,
  BASE_URL_TEST,
  GET_FARMER_DETAIL_API,
} from '../utilities/constants';
import axios from 'axios';

var endpoint = BASE_URL_TEST + GET_FARMER_DETAIL_API;
var headers = {
  'Content-Type': 'application/json',
  Authorization: '123456',
};

const farmerDetailAPI = farmer_id => dispatch => {
  dispatch(farmerDetail());

  console.log('data is: ' + farmer_id);

  var data = {
    farmer_id: farmer_id,
  };

  axios
    .post(endpoint, data, {headers: headers})
    .then(json => {
      dispatch(farmerDetailSuccess(json.data));
    })
    .catch(error => {
      dispatch(farmerDetailFailure(error.message));
    });
};

const farmerDetail = () => ({
  type: FARMER_DETAIL,
});

const farmerDetailSuccess = data => ({
  type: FARMER_DETAIL_SUCCESS,
  loading: false,
  data: data,
});

const farmerDetailFailure = error => ({
  type: FARMER_DETAIL_FAILURE,
  loading: false,
  error: error,
});

export default farmerDetailAPI;
