import { connect } from 'react-redux';
import { removeItem, emptyCart, addToCart, farmerDetailAPI, deleteLotApi, addFarmer } from '../actions';

import FarmerDetail from '../components/preview/FarmerDetail';

const mapStateToProps = state => ({
    cart: state.cartReducer,
    data: state.farmerDetail,
    deleteLot: state.deleteLotReducer

})

const mapDispatchToProps = dispatch => ({
    addToCart: (item) => dispatch(addToCart(item)),
    removeItem: (item) => dispatch(removeItem(item)),
    emptyCart: () => dispatch(emptyCart()),
    getFarmerDetail: (farmer_id) => dispatch(farmerDetailAPI(farmer_id)),
    deleteLot: (lot_id) => dispatch(deleteLotApi(lot_id)),
    addFarmer: (item) => dispatch(addFarmer(item))

})

export default connect(mapStateToProps, mapDispatchToProps)(FarmerDetail);

