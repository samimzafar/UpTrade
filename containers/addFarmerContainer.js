import { connect } from 'react-redux';
import { removeItem } from '../actions';

import AddFarmer3 from '../components/farmer/AddFarmer3';

const mapStateToProps = state => ({
    cart: state.cartReducer,

})

const mapDispatchToProps = dispatch => ({
    removeItem: (item) => dispatch(removeItem(item)),

})

export default connect(mapStateToProps, mapDispatchToProps)(AddFarmer3);

