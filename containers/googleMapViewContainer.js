import {connect} from 'react-redux';
import {downloadLocaleAPI, pushDetailAPI, userDetailAPI} from '../actions';
import GoogleMapView from '../components/map/GoogleMapView';

const mapStateToProps = state => ({
  //   lms: state.downloadLocaleReducer,
  //   data: state.userDetailReducer,
});

const mapDispatchToProps = dispatch => ({
  // downloadLocale: (locale) => dispatch(downloadLocaleAPI(locale)),
  // userDetailAPI: (user_id) => dispatch(userDetailAPI(user_id))
});

export default connect(mapStateToProps, mapDispatchToProps)(GoogleMapView);
