import {
    ADD_LOT,
    ADD_LOT_SUCCESS,
    ADD_LOT_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: true,
    error: null,
    data: []
}

export default function addLotReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_LOT:
            return {
                ...state,
                loading: true,
                error: null,
                data: []
            }
        case ADD_LOT_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case ADD_LOT_FAILURE:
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