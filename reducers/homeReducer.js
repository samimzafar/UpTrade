import { GET_FARMER, GET_FARMER_SUCCESS, GET_FARMER_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function homeReducer (state = initialState, action) {
    switch (action.type) {
        case GET_FARMER:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case GET_FARMER_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case GET_FARMER_FAILURE:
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