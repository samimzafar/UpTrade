import {connect} from 'react-redux';
import {
  addToCart,
  uploadAnimalImageAPI,
  replaceItem,
  animalCategoriesAction,
  farmerDetailAPI,
  homeActionAPI,
  setVaccinationList,
} from '../actions';
import TagView from '../components/tag/tagView';

const mapStateToProps = state => ({
  data: state.addTagReducer,
  cart: state.cartReducer,
  uploadAnimal: state.uploadAnimalImageReducer,
  animalList: state.animalCategoriesReducer,
  agent_id: state.signInReducer,
  newFarmer: state.NewFarmerAddReducer.newFarmer,
  vaccinationList: state.VaccinationListReducer.vaccinationList,
});

const mapDispatchToProps = dispatch => ({
  addToCart: item => dispatch(addToCart(item)),
  uploadAnimalImageAPI: image => dispatch(uploadAnimalImageAPI(image)),
  replaceItemInCart: item => dispatch(replaceItem(item)),
  animalCategoriesAction: () => dispatch(animalCategoriesAction()),
  getFarmerDetail: farmer_id => dispatch(farmerDetailAPI(farmer_id)),
  setVaccinationList: vacList => dispatch(setVaccinationList(vacList)),

  homeActionAPI: (username, page_no, created_by) =>
    dispatch(homeActionAPI(username, page_no, created_by)),
});

export default connect(mapStateToProps, mapDispatchToProps)(TagView);
