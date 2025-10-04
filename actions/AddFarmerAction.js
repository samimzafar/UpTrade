import {
  ADD_FARMER,
  ADD_FARMER_SUCCESS,
  ADD_FARMER_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  DEVICE_TOKEN,
  HEADER_TOKEN_TEST,
  ADD_FARMER_API,
  ASYNC_KEYS,
} from '../utilities/constants';

import {Platform} from 'react-native';

import axios from 'axios';
import { setValue } from '../utilities/storageWrapper';

/* */
var endpoint = BASE_URL_TEST + ADD_FARMER_API;
var headers = {
  Authorization: '123456',
  'Content-Type': 'multipart/form-data',
};

const addFarmerAPI =
  (
    name,
    cnic,
    phone,
    familyIncome,
    address,
    profile_image,
    allData,
    created_by,
    bisp,
    selectedVillageID,
    userID,
  ) =>
  dispatch => {
    dispatch(addFarmer());
    const data = new FormData();

    if (userID != null) {
      data.append('farmer_id', userID);
    }
    data.append('name', name);
    data.append('cnic', cnic);
    data.append('phone', phone);
    data.append('familyIncome', familyIncome);
    data.append('address', address);
    data.append('created_by', created_by);
    data.append('bisp', bisp);
    data.append('navalue', selectedVillageID);

    var parsed = JSON.parse(allData);

    var goat = parsed['goat'];
    var male_goat = goat['male'];
    var female_goat = goat['female'];
    data.append('goat_without_teeth', male_goat['without_teeth']);
    data.append('goat_two_teeth', male_goat['two_teeth']);
    data.append('goat_four_teeth', male_goat['four_teeth']);
    data.append('goat_six_teeth', male_goat['six_teeth']);

    data.append('female_goat_without_teeth', female_goat['without_teeth']);
    data.append('female_goat_two_teeth', female_goat['two_teeth']);
    data.append('female_goat_four_teeth', female_goat['four_teeth']);
    data.append('female_goat_six_teeth', female_goat['six_teeth']);

    var sheep = parsed['sheep'];
    var male_sheep = sheep['male'];
    var female_sheep = sheep['female'];
    data.append('sheep_without_teeth', male_sheep['without_teeth']);
    data.append('sheep_two_teeth', male_sheep['two_teeth']);
    data.append('sheep_four_teeth', male_sheep['four_teeth']);
    data.append('sheep_six_teeth', male_sheep['six_teeth']);

    data.append('female_sheep_without_teeth', female_sheep['without_teeth']);
    data.append('female_sheep_two_teeth', female_sheep['two_teeth']);
    data.append('female_sheep_four_teeth', female_sheep['four_teeth']);
    data.append('female_sheep_six_teeth', female_sheep['six_teeth']);

    var cow = parsed['cow'];
    var male_cow = cow['male'];
    var female_cow = cow['female'];
    data.append('cow_without_teeth', male_cow['without_teeth']);
    data.append('cow_two_teeth', male_cow['two_teeth']);
    data.append('cow_four_teeth', male_cow['four_teeth']);
    data.append('cow_six_teeth', male_cow['six_teeth']);

    data.append('female_cow_without_teeth', female_cow['without_teeth']);
    data.append('female_cow_two_teeth', female_cow['two_teeth']);
    data.append('female_cow_four_teeth', female_cow['four_teeth']);
    data.append('female_cow_six_teeth', female_cow['six_teeth']);

    var buffalo = parsed['buffalo'];
    var buffalo_male = buffalo['male'];
    var buffalo_female = buffalo['female'];
    data.append('buffalo_without_teeth', buffalo_male['without_teeth']);
    data.append('buffalo_two_teeth', buffalo_male['two_teeth']);
    data.append('buffalo_four_teeth', buffalo_male['four_teeth']);
    data.append('buffalo_six_teeth', buffalo_male['six_teeth']);

    data.append(
      'female_buffalo_without_teeth',
      buffalo_female['without_teeth'],
    );
    data.append('female_buffalo_two_teeth', buffalo_female['two_teeth']);
    data.append('female_buffalo_four_teeth', buffalo_female['four_teeth']);
    data.append('female_buffalo_six_teeth', buffalo_female['six_teeth']);

    //console.log('IMAGE123: ' + JSON.stringify(profile_image.uri));

    if (typeof profile_image == 'string' && profile_image.includes('http')) {
      data.append('profile_image_old', profile_image);
    } else {
      if (Platform.OS == 'ios') {
        data.append('profile_image', {
          uri: profile_image,
          type: 'image/jpeg',
          name: 'image.jpg',
        });
      } else {
        data.append('profile_image', {
          uri: profile_image.uri,
          type: 'image/jpeg',
          name: 'image.jpg',
        });
      }
    }

    console.log('bisp' + bisp);
    console.log('created_by' + created_by);
    console.log('URL1: ' + endpoint);
    console.log('HEADERS1: ' + JSON.stringify(headers));
    console.log('PARAMS1: ' + JSON.stringify(data));
    console.log('PARAMS1: ' + JSON.stringify(data));
    console.log('PROFILE IMAGE1: ' + JSON.stringify(profile_image.uri));

    console.log('api data', data);

    axios
      .post(endpoint, data, {headers: headers})
      .then(json => {
        console.log('Add Farmer: then part:' + JSON.stringify(json.data));
        setValue(ASYNC_KEYS.NEW_CREATED_FARMER, JSON.stringify(json.data.data));
        dispatch(addFarmerSuccess(json.data));
      })
      .catch(error => {
        console.log('Add Farmer: err:' + error);
        dispatch(addFarmerFailure(error.message));
      });
  };

const addFarmer = () => ({
  type: ADD_FARMER,
});

const addFarmerSuccess = data => ({
  type: ADD_FARMER_SUCCESS,
  loading: false,
  data: data,
});

const addFarmerFailure = error => ({
  type: ADD_FARMER_FAILURE,
  loading: false,
  error: error,
});

export default addFarmerAPI;
