import {
  ADD_IMAGE,
  ADD_IMAGE_SUCCESS,
  ADD_IMAGE_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  ADD_IMAGE_API
} from '../utilities/constants'

import {
  Platform
}
  from 'react-native';

import axios from "axios"

/* */
var endpoint = BASE_URL_TEST + ADD_IMAGE_API;
var headers = {
  "Authorization": "123456",
}


const addImageAPI = (type, image, image_name) => (
  dispatch => {
    dispatch(addImage())

    const data = new FormData();
    data.append('type', type);
    data.append('image_name', image_name);
    if (Platform.OS == 'ios') {
      data.append('image', {
        uri: image,
        type: 'image/jpeg',
        name: image_name
      })
    } else {
      data.append('image', {
        uri: image,
        type: 'image/jpeg',
        name: image_name
      })
    }


    console.log("========> addImageAPI Params: " + JSON.stringify(data));


    axios.post(endpoint, data, { headers: headers })
      .then(json => {
        console.log("========> addImageAPI Response " + JSON.stringify(json.data));
        dispatch(addImageSuccess(json.data))
      })
      .catch(error => {
        console.log("Add Image: err:" + error);
        dispatch(addImageFailure(error.message))
      })
  }
)

const addImage = () => ({
  type: ADD_IMAGE
})

const addImageSuccess = (data) => ({
  type: ADD_IMAGE_SUCCESS,
  loading: false,
  data: data
})

const addImageFailure = (error) => ({
  type: ADD_IMAGE_FAILURE,
  loading: false,
  error: error
})

export default addImageAPI
