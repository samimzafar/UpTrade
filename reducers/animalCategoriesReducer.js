import {
  ANIMAL_CATEGORIES,
  ANIMAL_CATEGORIES_SUCCESS,
  ANIMAL_CATEGORIES_FAILURE,
} from '../utilities/constants';

const initialState = {
  loading: true,
  error: null,
  data: [],
};

export default function animalCategoriesReducer(state = initialState, action) {
  switch (action.type) {
    case ANIMAL_CATEGORIES:
      return {
        ...state,
        loading: action.loading,
        error: null,
        data: [],
      };
    case ANIMAL_CATEGORIES_SUCCESS:
      console.log('success animal categories', JSON.stringify(action.data));
      return {
        ...state,
        loading: action.loading,
        error: null,
        data: action.data,
      };
    case ANIMAL_CATEGORIES_FAILURE:
      // console.log("failure animal",action.data)

      return {
        ...state,
        loading: action.loading,
        error: action.error,
        data: [],
      };
    default:
      return state;
  }
}
