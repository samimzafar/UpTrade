import {connect} from 'react-redux';
import {signInUserAPI} from '../actions';
import DashBoard from '../components/DashBoard/DashBoard';

const mapStateToProps = state => ({
  data: state.signInReducer,
});

const mapDispatchToProps = dispatch => ({
  signInUserAPI: (email, password, device_token) =>
    dispatch(signInUserAPI(email, password, device_token)),
});

export default connect(mapStateToProps, mapDispatchToProps)(DashBoard);
