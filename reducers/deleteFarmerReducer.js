import {
    DELETE_FARMER,
    DELETE_FARMER_SUCCESS,
    DELETE_FARMER_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function deleteFarmerReducer(state = initialState, action) {
    switch (action.type) {
        case DELETE_FARMER:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case DELETE_FARMER_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case DELETE_FARMER_FAILURE:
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