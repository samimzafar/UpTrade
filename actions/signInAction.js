import {
  USER_SIGNIN,
  USER_SIGNIN_SUCCESS,
  USER_SIGNIN_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  SIGNIN_API,
  ASYNC_KEYS,
} from '../utilities/constants';
import axios from 'axios';
import {Platform} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setValue } from '../utilities/storageWrapper';

/* */
var endpoint = BASE_URL_TEST + SIGNIN_API;
var headers = {
  'Content-Type': 'application/json',
  Authorization: '123456',
};

const signInUserAPI = (email, password, device_token) => dispatch => {
  dispatch(signInUser());

  var data = {
    email: email,
    password: password,
    device_type: Platform.OS === 'ios' ? 'ios' : 'android',
    device_token: device_token,
  };
  console.log('URL: ' + endpoint);
  console.log('HEADERS: ' + JSON.stringify(headers));
  console.log('PARAMS: ' + JSON.stringify(data));

  axios
    .post(endpoint, data, {headers: headers})
    .then(async json => {
      console.log('Sign In: then part:' + JSON.stringify(json.data));
      console.log('::Success Auth User ID::', json.data.data?.user_id);
      const userId=json.data.data?.user_id
      await setValue(ASYNC_KEYS.AGENT_ID,userId)
      dispatch(signInUserSuccess(json.data));
    })
    .catch(error => {
      console.log('Sign In: err:' + error);
      dispatch(signInUserFailure(error.message));
    });
};

const signInUser = () => ({
  type: USER_SIGNIN,
});

const signInUserSuccess = data => ({
  type: USER_SIGNIN_SUCCESS,
  loading: false,
  data: data,
});

const signInUserFailure = error => ({
  type: USER_SIGNIN_FAILURE,
  loading: false,
  error: error,
});

export default signInUserAPI;
