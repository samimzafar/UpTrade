import { connect } from 'react-redux';
import { farmerRegistrationAPI } from '../actions';
import AddFarmer1 from '../components/farmer/AddFarmer1';

const mapStateToProps = state => ({
    data: state.farmerRegistrationReducer
})

const mapDispatchToProps = dispatch =>({
    farmerRegistrationAPI: (cnic) => dispatch(farmerRegistrationAPI(cnic)),
   
})

export default connect(mapStateToProps, mapDispatchToProps)(AddFarmer1);

