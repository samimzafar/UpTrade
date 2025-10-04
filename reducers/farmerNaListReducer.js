import { 
    GET_NALIST, 
    GET_NALIST_SUCCESS, 
    GET_NALIST_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function farmerNaListReducer (state = initialState, action) {
    switch (action.type) {
        case GET_NALIST:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case GET_NALIST_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case GET_NALIST_FAILURE:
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