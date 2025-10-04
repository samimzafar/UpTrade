import { connect } from 'react-redux';
import { removeItem, emptyCart, addLotApi, addLotPaymentAPI } from '../actions';

import PaymentScreen from '../components/cart/PaymentScreen';

const mapStateToProps = state => ({
    cart: state.cartReducer,
    data: state.addLotReducer,
    lotPayment: state.lotPaymentReducer
})

const mapDispatchToProps = dispatch => ({
    removeItem: (item) => dispatch(removeItem(item)),
    emptyCart: () => dispatch(emptyCart()),
    addLot: (farmer_id, userID, animals, advanceAmount, totalAmount, remaining_amount, village_id, animal_type) =>
        dispatch(addLotApi(farmer_id, userID, animals, advanceAmount, totalAmount, remaining_amount, village_id, animal_type)),
    lotPaymentAPI: (lot_id, amount) => dispatch(addLotPaymentAPI(lot_id, amount))
})

export default connect(mapStateToProps, mapDispatchToProps)(PaymentScreen);

