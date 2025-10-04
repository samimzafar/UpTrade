import {
  ADD_ANIMAL_IMAGE,
  ADD_ANIMAL_IMAGE_SUCCESS,
  ADD_ANIMAL_IMAGE_FAILURE,
  BASE_URL_TEST,
  UPLOAD_ANIMAL_IMAGE_API,
} from '../utilities/constants';

import {Platform} from 'react-native';

import axios from 'axios';
import { strings } from '../locales/i18n';

/* */
var endpoint = BASE_URL_TEST + UPLOAD_ANIMAL_IMAGE_API;
var headers = {
  Authorization: '123456',
};

const uploadAnimalImageAPI = image => dispatch => {
  dispatch(addImage());
  const data = new FormData();
  if (Platform.OS == 'ios') {
    data.append('image', {
      uri: image,
      type: 'image/jpeg',
      name: 'image_name',
    });
  } else {
    data.append('image', {
      uri: image,
      type: 'image/jpeg',
      name: 'image',
    });
  }

  console.log('🚀===> uploadAnimalImageAPI endpoint: ' + endpoint+" -> image - ",image+" -> PARAMS1 - ",JSON.stringify(data));

  axios
    .post(endpoint, data, {headers: {'Content-Type': 'multipart/form-data'}})
    .then(json => {
      console.log('Add Image: then part:' + JSON.stringify(json.data));
      dispatch(addImageSuccess(json.data));
    })
    .catch(error => {
      // debugger
      console.log('Add Image: err:' + error);
      alert(strings('server_msgs.network_err_image_api'));
      dispatch(addImageFailure(error.message));
    });
};

const addImage = () => ({
  type: ADD_ANIMAL_IMAGE,
});

const addImageSuccess = data => ({
  type: ADD_ANIMAL_IMAGE_SUCCESS,
  loading: false,
  data: data,
});

const addImageFailure = error => ({
  type: ADD_ANIMAL_IMAGE_FAILURE,
  loading: false,
  error: error,
});

export default uploadAnimalImageAPI;
