import {
  ADD_TAG,
  ADD_TAG_SUCCESS,
  ADD_TAG_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  ADD_TAG_API,
} from '../utilities/constants';

import {Platform} from 'react-native';

import axios from 'axios';

/* */
var endpoint = BASE_URL_TEST + ADD_TAG_API;
var headers = {
  Authorization: '123456',
};

const tagActionAPI =
  (
    farmer_id,
    goat_age,
    goat_gender,
    goat_weight,
    goat_type,
    goat_tag_no,
    goat_fiziq,
    goat_breed,
    goat_health,
    goat_price,
    goat_pic,
    goat_disease,
  ) =>
  dispatch => {
    console.log('m called here TAHAKSDalsdklasksdlaskd');
    dispatch(addTag());
    const data = new FormData();
    data.append('farmer_id', farmer_id);
    data.append('goat_type', goat_type);
    data.append('goat_age', goat_age);
    data.append('goat_gender', goat_gender);
    data.append('goat_weight', goat_weight);
    data.append('goat_tag_no', goat_tag_no);
    data.append('goat_fiziq', goat_fiziq);
    data.append('goat_breed', goat_breed);
    data.append('goat_health', goat_health);
    data.append('goat_price', goat_price);
    data.append('goat_disease', goat_disease);

    // if(goat_disease)
    // {

    //   data.append('goat_pic', '');

    // }else{

    if (Platform.OS == 'ios') {
      data.append('goat_pic', {
        uri: goat_pic,
        type: 'image/jpeg',
        name: 'image.jpg',
      });
    } else {
      data.append('goat_pic', {
        uri: goat_pic.uri,
        type: 'image/jpeg',
        name: 'image.jpg',
      });
    }
    //}

    console.log('URL2: ' + goat_disease);
    console.log('URL1: ' + JSON.stringify(goat_pic));
    //console.log("HEADERS1: " + JSON.stringify(headers));
    console.log('PARAMS1: ' + JSON.stringify(data));
    //console.log('PROFILE IMAGE1: ' + JSON.stringify(goat_pic.uri));

    axios
      .post(endpoint, data, {headers: headers})
      .then(json => {
        console.log('Add Farmer: then part:' + JSON.stringify(json.data));
        dispatch(addTagSuccess(json.data));
      })
      .catch(error => {
        console.log('Add Farmer: err:' + error.message);
        dispatch(addTagFailure(error.message));
      });
  };

const addTag = () => ({
  type: ADD_TAG,
});

const addTagSuccess = data => ({
  type: ADD_TAG_SUCCESS,
  loading: false,
  data: data,
});

const addTagFailure = error => ({
  type: ADD_TAG_FAILURE,
  loading: false,
  error: error,
});

export default tagActionAPI;
