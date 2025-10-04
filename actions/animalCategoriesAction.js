import {
  ANIMAL_CATEGORIES,
  ANIMAL_CATEGORIES_SUCCESS,
  GET_ANIMAL_TYPE,
  BASE_URL_TEST,
  ANIMAL_CATEGORIES_FAILURE,
} from '../utilities/constants';
import axios from 'axios';
import {Platform} from 'react-native';

/* */
var endpoint = BASE_URL_TEST + GET_ANIMAL_TYPE;
var headers = {
  'Content-Type': 'application/json',
  Authorization: '123456',
};

const animalCategoriesAction = () => dispatch => {
  dispatch(animalCategories());
  fetch(endpoint, {
    method: 'GET',
    headers: headers,
  })
    .then(response => response.json())
    .then(responseJson => {
      //Success
      console.log('LIST OF ANIMAL:', JSON.stringify(responseJson.data));
      dispatch(animalCategoriesSuccess(responseJson.data));
    })
    .catch(error => {
      dispatch(animalCategoriesFailure(error.message));
    });
};

const animalCategories = () => ({
  type: ANIMAL_CATEGORIES,
  loading: true,
});

const animalCategoriesSuccess = data => ({
  type: ANIMAL_CATEGORIES_SUCCESS,
  loading: false,
  data: data,
});

const animalCategoriesFailure = error => ({
  type: ANIMAL_CATEGORIES_FAILURE,
  loading: false,
  error: error,
});

export default animalCategoriesAction;
