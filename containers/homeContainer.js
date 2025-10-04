import { connect } from 'react-redux';
import { downloadLocaleAPI, pushDetailAPI, allEventCategoryAPI } from '../actions';
import Home from '../components/home/Home';

const mapStateToProps = state => ({
    lms: state.downloadLocaleReducer,
    data: state.allEventCategoryReducer,
    push: state.pushDetailReducer
})

const mapDispatchToProps = dispatch =>({
    downloadLocale: (locale) => dispatch(downloadLocaleAPI(locale)),
    allEventCategoryAPI: (user_id) => dispatch(allEventCategoryAPI(user_id)),
    pushDetailAPI: (event_id, type) => dispatch(pushDetailAPI(event_id, type))
})

export default connect(mapStateToProps, mapDispatchToProps)(Home);

