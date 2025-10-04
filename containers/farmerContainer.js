import {connect} from 'react-redux';
import {addFarmerAPI} from '../actions';
import FarmerPreview from '../components/preview/FarmerPreview';

const mapStateToProps = state => ({
  cart: state.cartReducer,
  data: state.addFarmerReducer,
  newFarmer: state.NewFarmerAddReducer.newFarmer,
  bulkFromNewFarmer: state.NewFarmerAddReducer.bulkFromNewFarmer,
});

const mapDispatchToProps = dispatch => ({
  addFarmerAPI: (
    name,
    cnic,
    phone,
    familyIncome,
    address,
    profile_image,
    allData,
    created_by,
    bisp,
    navalue,
    userID,
  ) =>
    dispatch(
      addFarmerAPI(
        name,
        cnic,
        phone,
        familyIncome,
        address,
        profile_image,
        allData,
        created_by,
        bisp,
        navalue,
        userID,
      ),
    ),
});

export default connect(mapStateToProps, mapDispatchToProps)(FarmerPreview);
