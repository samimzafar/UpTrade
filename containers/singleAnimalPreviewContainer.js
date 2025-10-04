import { connect } from 'react-redux';
import { tagActionAPI, addToCart, replaceItem, addFarmer } from '../actions';
import SingleAnimalPreview from '../components/preview/SingleAnimalPreview';

const mapStateToProps = state => ({
    data: state.addTagReducer,
    cart: state.cartReducer,

})

const mapDispatchToProps = dispatch => ({
    tagActionAPI: (farmer_id, goat_age, goat_gender, goat_weight, goat_type, goat_tag_no,
        goat_fiziq, goat_breed, goat_health, goat_price, goat_pic, goat_disease) =>

        dispatch(tagActionAPI(farmer_id, goat_age, goat_gender, goat_weight, goat_type, goat_tag_no,
            goat_fiziq, goat_breed, goat_health, goat_price, goat_pic, goat_disease)),
    addToCart: (item) => dispatch(addToCart(item)),
    replaceItem: (item) => dispatch(replaceItem(item)),
    addFarmer: (item) => dispatch(addFarmer(item))

})

export default connect(mapStateToProps, mapDispatchToProps)(SingleAnimalPreview);
