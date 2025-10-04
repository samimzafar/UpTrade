import {
  ADD_BULK_IMAGE,
  ADD_BULK_IMAGE_SUCCESS,
  ADD_BULK_IMAGE_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  ADD_IMAGE_API,
  UPLOAD_ANIMAL_IMAGE_API,
} from '../utilities/constants';

import {Platform} from 'react-native';

import axios from 'axios';

/* */
var endpoint = BASE_URL_TEST + ADD_IMAGE_API;
var headers = {
  Authorization: '123456',
  'Content-Type': 'application/json; charset=UTF-8',
};

const bulkAnimalImages = lot => dispatch => {
  // dispatch(addImage())

  let requests = [];

  if (lot.animals.length > 0) {
    lot.animals.forEach(function (item) {
      // var image = 'file://data' + item.goat_pic;
      var image = item?.goat_pic?.uri;

      // var image = 'file://storage/emulated/0/Android/data/com.uptrade/files/Pictures/image-33e809a3-2929-4ebd-aab9-b51593659153.jpg'
      var image_name = item.goat_image;
      const data = new FormData();
      data.append('type', 'goat');
      data.append('image_name', image_name);
      if (Platform.OS == 'ios') {
        data.append('image', {
          uri: image,
          type: 'image/jpeg',
          name: image_name,
        });
      } else {
        data.append('image', {
          uri: image,
          type: 'image/jpeg',
          name: image_name,
        });
      }
      requests.push(axios.post(endpoint, data, {headers: headers}));
      // axios.post(endpoint, data, { headers: headers }).then(json => {
      //   console.log("Add Image: then part:" + JSON.stringify(json.data));
      //   dispatch(addImageSuccess(json.data))
      // })
      //   .catch(error => {
      //     console.log("Add Image: err:" + error);
      //     dispatch(addImageFailure(error.message))
      //   })
    });
  }

  console.log('Add Image: PARAMS1: ', requests);

  axios
    .all(requests)
    .then(
      axios.spread((...responses) => {
        // use/access the results
        dispatch(addImageSuccess(responses));

        console.log(responses);
      }),
    )
    .catch(errors => {
      // react on errors.
      dispatch(addImageFailure(errors.message));

      console.log(errors);
    });

  // console.log("Add Image: PARAMS1: " + JSON.stringify(data));

  //   axios.post(endpoint, data, { headers: headers })
  //     .then(json => {
  //       console.log("Add Image: then part:" + JSON.stringify(json.data));
  //       dispatch(addImageSuccess(json.data))
  //     })
  //     .catch(error => {
  //       console.log("Add Image: err:" + error);
  //       dispatch(addImageFailure(error.message))
  //     })
};

const addImage = () => ({
  type: ADD_BULK_IMAGE,
});

const addImageSuccess = data => ({
  type: ADD_BULK_IMAGE_SUCCESS,
  loading: false,
  data: data,
});

const addImageFailure = error => ({
  type: ADD_BULK_IMAGE_FAILURE,
  loading: false,
  error: error,
});

export default bulkAnimalImages;
