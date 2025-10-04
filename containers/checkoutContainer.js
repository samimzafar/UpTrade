import { connect } from 'react-redux';
import { removeItem, emptyCart, replaceItem } from '../actions';

import CheckOut from '../components/cart/Checkout';

const mapStateToProps = state => ({
    cart: state.cartReducer,

})

const mapDispatchToProps = dispatch => ({
    removeItem: (item) => dispatch(removeItem(item)),
    emptyCart: () => dispatch(emptyCart()),
    replaceItem: (item) => dispatch(replaceItem(item))
})

export default connect(mapStateToProps, mapDispatchToProps)(CheckOut);

