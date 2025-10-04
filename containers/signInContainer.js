import { connect } from 'react-redux';
import { signInUserAPI } from '../actions';
import SignIn from '../components/auth/SignIn';

const mapStateToProps = state => ({
    data: state.signInReducer
})

const mapDispatchToProps = dispatch => ({
    signInUserAPI: (email, password, device_token) => dispatch(signInUserAPI(email, password, device_token))
})

export default connect(mapStateToProps, mapDispatchToProps)(SignIn);
