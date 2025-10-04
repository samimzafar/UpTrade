import {SET_VACCINATION_LIST} from '../utilities/constants';

const initialState = {
  vaccinationList: [],
};

const VaccinationListReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_VACCINATION_LIST: {
      return {
        ...state,
        vaccinationList: action.vaccinationList,
      };
    }
    default: {
      return state;
    }
  }
};

export default VaccinationListReducer;
