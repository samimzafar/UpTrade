import {
    DELETE_LOT,
    DELETE_LOT_SUCCESS,
    DELETE_LOT_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: true,
    error: null,
    data: []
}

export default function deleteLotReducer(state = initialState, action) {
    switch (action.type) {
        case DELETE_LOT:
            return {
                ...state,
                loading: true,
                error: null,
                data: []
            }
        case DELETE_LOT_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case DELETE_LOT_FAILURE:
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