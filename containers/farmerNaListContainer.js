import { connect } from 'react-redux';
import { farmerNaListAPI } from '../actions';
import AddFarmer1 from '../components/farmer/AddFarmer1';

const mapStateToProps = state => ({
    cart: state.cartReducer,
    data: state.farmerNaListReducer
})

const mapDispatchToProps = dispatch => ({
    farmerNaListAPI: (user_id) => dispatch(farmerNaListAPI(user_id)),

})

export default connect(mapStateToProps, mapDispatchToProps)(AddFarmer1);

