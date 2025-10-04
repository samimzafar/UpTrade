import { 
    CHECK_CNIC, 
    CHECK_CNIC_SUCCESS, 
    CHECK_CNIC_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function farmerRegistrationReducer (state = initialState, action) {
    switch (action.type) {
        case CHECK_CNIC:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case CHECK_CNIC_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case CHECK_CNIC_FAILURE:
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