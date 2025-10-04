import {SET_VACCINATION_LIST} from '../utilities/constants';

export const setVaccinationList = vaccinationList => {
  return {
    type: SET_VACCINATION_LIST,
    vaccinationList: vaccinationList,
  };
};
