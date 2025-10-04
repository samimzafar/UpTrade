import {
    FARMER_DETAIL,
    FARMER_DETAIL_SUCCESS,
    FARMER_DETAIL_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: true,
    error: null,
    data: []
}

export default function farmerDetailReducer(state = initialState, action) {
    switch (action.type) {
        case FARMER_DETAIL:
            return {
                ...state,
                loading: true,
                error: null,
                data: []
            }
        case FARMER_DETAIL_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case FARMER_DETAIL_FAILURE:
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