import {
  SET_ADD_NEW_FARMER,
  SET_BULK_FROM_NEW_FARMER,
} from '../utilities/constants';

export const setNewFarmer = newFarmer => {
  return {
    type: SET_ADD_NEW_FARMER,
    newFarmer: newFarmer,
  };
};

export const setNewFarmerBulk = bulkFromNewFarmer => {
  return {
    type: SET_BULK_FROM_NEW_FARMER,
    bulkFromNewFarmer: bulkFromNewFarmer,
  };
};
