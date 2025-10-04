import { ADD_TO_CART, EMPTY_CART, REMOVE_FROM_CART, REPLACE_ITEM, FARMER_DATA } from '../utilities/constants';
const initialState = {
    cart: [],
    totalItems: 0,
    farmerData: ''
}
export default function (state = initialState, action) {
    switch (action.type) {
        case FARMER_DATA:
            return {
                ...state,

                farmerData: action.payload,
                // totalItems: state.total + parseInt(action.payload.goat_price) 
                // totalItems: totalItems+1 

            }
        case ADD_TO_CART:
            return {
                ...state,
                totalItems: state.cart.length + 1,

                cart: [action.payload, ...state.cart],
                // totalItems: state.total + parseInt(action.payload.goat_price) 
                // totalItems: totalItems+1 

            }

        case EMPTY_CART:
            return {
                ...state,
                cart: [],
                totalItems: 0,
                farmerData: ''
            }
        case REMOVE_FROM_CART:
            return {
                ...state,
                totalItems: state.cart.length - 1,

                cart: state.cart.filter((item, i) => i !== action.payload.index),
                // total: state.total - parseInt(action.payload.item.goat_price) 
                // totalItems: totalItems-1
            }
        case REPLACE_ITEM:
            return {
                ...state,
                totalItems: state.cart.length,
                cart: state.cart.map(
                    (item, i) => i === action.payload.oldObj ? action.payload.newObj
                        : item
                )
                // cart: (state.cart[action.payload.oldObj] = action.payload.newObj)
                // cart: newArray

            }
        default:
            return state
    }
}

//  getData(cartData, payload){
// return cartData[payload.oldObj.index] = payload.newObj
// }