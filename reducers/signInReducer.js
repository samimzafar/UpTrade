import {
  USER_SIGNIN,
  USER_SIGNIN_SUCCESS,
  USER_SIGNIN_FAILURE,
} from '../utilities/constants';

const initialState = {
  loading: false,
  error: null,
  data: [],
};

export default function signInReducer(state = initialState, action) {
  switch (action.type) {
    case USER_SIGNIN:
      return {
        ...state,
        loading: false,
        error: null,
        data: [],
      };
    case USER_SIGNIN_SUCCESS:
      //   console.log('success from auth', action.data?.user_id);
      return {
        ...state,
        loading: false,
        error: null,
        data: action.data,
      };
    case USER_SIGNIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
        data: [],
      };
    default:
      return state;
  }
}
