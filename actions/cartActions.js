import { ADD_TO_CART, REMOVE_FROM_CART, EMPTY_CART, REPLACE_ITEM, FARMER_DATA } from '../utilities/constants';

export const addToCart = (item, farmerData) => dispatch => {
	dispatch({
		type: ADD_TO_CART,
		payload: item
	})
}

export const addFarmer = (item) => dispatch => {
	dispatch({
		type: FARMER_DATA,
		payload: item
	})
}

export const removeItem = (item) => dispatch => {
	dispatch({
		type: REMOVE_FROM_CART,
		payload: item
	})
}

export const replaceItem = (item) => dispatch => {
	dispatch({
		type: REPLACE_ITEM,
		payload: item
	})
}

export const emptyCart = () => dispatch => {
	dispatch({
		type: EMPTY_CART
	})
}


