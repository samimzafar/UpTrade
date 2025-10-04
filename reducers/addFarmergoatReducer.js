import { 
    ADD_FARMERGOAT, 
    ADD_FARMERGOAT_SUCCESS, 
    ADD_FARMERGOAT_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function addFarmergoatReducer (state = initialState, action) {
    switch (action.type) {
        case ADD_FARMERGOAT:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case ADD_FARMERGOAT_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case ADD_FARMERGOAT_FAILURE:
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