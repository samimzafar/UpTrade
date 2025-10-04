import { 
    ADD_FARMER, 
    ADD_FARMER_SUCCESS, 
    ADD_FARMER_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function addFarmerReducer (state = initialState, action) {
    switch (action.type) {
        case ADD_FARMER:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case ADD_FARMER_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case ADD_FARMER_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.error,
                data: []
            }
        default:
            return state
    }
}