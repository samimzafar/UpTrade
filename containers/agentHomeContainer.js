import {connect} from 'react-redux';
import {homeActionAPI} from '../actions';
import {addImageAPI} from '../actions';
import {
  addfarmergoatAPI,
  deleteFarmerAAPI,
  addBulkImageApi,
  addLotApi,
  setNewFarmer,
} from '../actions';
import {setNewFarmerBulk} from '../actions/NewFarmerAddAction';
import AgentHome from '../components/home/AgentHome';

const mapStateToProps = state => ({
  data: state.homeReducer,
  imageupload: state.addImageReducer,
  addFarmergoat: state.addFarmergoatReducer,
  deleteFarmers: state.deleteFarmer,
  addLot: state.addLotReducer,
  cart: state.cartReducer,
  newFarmer: state.NewFarmerAddReducer.newFarmer,
});

const mapDispatchToProps = dispatch => ({
  setNewFarmer: obj => dispatch(setNewFarmer(obj)),
  setNewFarmerBulk: flag => dispatch(setNewFarmerBulk(flag)),

  homeActionAPI: (username, page_no, created_by) =>
    dispatch(homeActionAPI(username, page_no, created_by)),
  addImageAPI: (image_type, image, image_name) =>
    dispatch(addImageAPI(image_type, image, image_name)),
  addfarmergoatAPI: (user_data, goat_data) =>
    dispatch(addfarmergoatAPI(user_data, goat_data)),
  deleteFarmerAAPI: farmer_id => dispatch(deleteFarmerAAPI(farmer_id)),
  addBulkImagesAPI: lot => dispatch(addBulkImageApi(lot)),
  addLotApi: (
    farmer_id,
    userID,
    animals,
    advanceAmount,
    totalAmount,
    remaining_amount,
    village_id,
    animal_type,
  ) =>
    dispatch(
      addLotApi(
        farmer_id,
        userID,
        animals,
        advanceAmount,
        totalAmount,
        remaining_amount,
        village_id,
        animal_type,
      ),
    ),
});

export default connect(mapStateToProps, mapDispatchToProps)(AgentHome);
