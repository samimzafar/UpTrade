/** @format */

import {combineReducers} from 'redux';
import signInReducer from './signInReducer';
import addFarmerReducer from './addFarmerReducer';
import downloadLocaleReducer from './downloadLocaleReducer';
import homeReducer from './homeReducer';
import farmerRegistrationReducer from './farmerRegistrationReducer';
import addTagReducer from './addTagReducer';
import addImageReducer from './addImageReducer';
import addFarmergoatReducer from './addFarmergoatReducer';
import farmerNaListReducer from './farmerNaListReducer';
import animalReducer from './animalsReducer';
import cartReducer from './cartReducer';
import deleteFarmer from './deleteFarmerReducer';
import farmerDetail from './farmerDetailReducer';
import addLotReducer from './addLotReducer';
import deleteLotReducer from './deleteLotReducer';
import lotPaymentReducer from './lotPaymentReducer';
import addBulImageReducer from './addBulkImageReducer';
import animalCategoriesReducer from './animalCategoriesReducer';

import uploadAnimalImageReducer from './animalImageUploadReducer';
import AnimalLotBuyingReducer from './AnimalLotBuyingReducer';
import NewFarmerAddReducer from './NewFarmerAddReducer';
import VaccinationListReducer from './VaccinationListReducer';

const rootReducer = combineReducers({
  signInReducer,
  addFarmerReducer,
  downloadLocaleReducer,
  homeReducer,
  farmerRegistrationReducer,
  addTagReducer,
  addImageReducer,
  addFarmergoatReducer,
  farmerNaListReducer,
  animalReducer,
  cartReducer,
  deleteFarmer,
  farmerDetail,
  uploadAnimalImageReducer,
  addLotReducer,
  deleteLotReducer,
  lotPaymentReducer,
  addBulImageReducer,
  animalCategoriesReducer,
  AnimalLotBuyingReducer,
  NewFarmerAddReducer,
  VaccinationListReducer,
});

export default rootReducer;
