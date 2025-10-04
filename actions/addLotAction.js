import {
  ADD_LOT,
  ADD_LOT_SUCCESS,
  ADD_LOT_FAILURE,
  BASE_URL_TEST,
  BASE_URL_LIVE,
  ADD_LOT_API,
} from '../utilities/constants';

import {Platform} from 'react-native';

import axios from 'axios';

/* */
var endpoint = BASE_URL_TEST + ADD_LOT_API;
var headers = {
  Authorization: '123456',
  'Content-Type': 'application/json',
};

const addLotApi =
  (
    farmer_id,
    userID,
    village_id,
    advanceAmount,
    totalAmount,
    remaining_amount,
    animal_type,
    animals,
  ) =>
  dispatch => {
    console.log("🚀 ====>  addLotApi API called Animal object :",animals)
    dispatch(addTag());

    let animalss = animals;
    animalss.forEach(function (v) {
      delete v.farmer_id;
    });
    animalss.forEach(function (v) {
      delete v.goat_pic;
    });

    var data = {
      farmer_id: farmer_id,
      agent_id: userID,
      village_id: village_id,
      total_animal: animals.length,
      advance: advanceAmount,
      total_amount: totalAmount,
      remaining_amount: remaining_amount.toString(),
      animal_type: animal_type,
      animals: animalss,
    };
    console.log('PARAMS1 of post: ' + JSON.stringify(data));
    axios
      .post(endpoint, data, {headers: headers})
      .then(json => {
        console.log(
          'Add Farmer: then part:::::::::' + JSON.stringify(json.data),
        );
        dispatch(addTagSuccess(json.data));
      })
      .catch(error => {
        console.log('Add Farmer: err:' + error.message);
        dispatch(addTagFailure(error.message));
      });
  };

const addTag = () => ({
  type: ADD_LOT,
});

const addTagSuccess = data => ({
  type: ADD_LOT_SUCCESS,
  loading: false,
  data: data,
});

const addTagFailure = error => ({
  type: ADD_LOT_FAILURE,
  loading: false,
  error: error,
});

export default addLotApi;
