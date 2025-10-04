import {
  SET_ADD_NEW_FARMER,
  SET_BULK_FROM_NEW_FARMER,
} from '../utilities/constants';

const initialState = {
  newFarmer: null,
  bulkFromNewFarmer: false,
};

const NewFarmerAddReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_ADD_NEW_FARMER: {
      return {
        ...state,
        newFarmer: action.newFarmer,
      };
    }
    case SET_BULK_FROM_NEW_FARMER: {
      return {
        ...state,
        bulkFromNewFarmer: action.bulkFromNewFarmer,
      };
    }
    default: {
      return state;
    }
  }
};

export default NewFarmerAddReducer;
