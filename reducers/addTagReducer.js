import { 
    ADD_TAG, 
    ADD_TAG_SUCCESS, 
    ADD_TAG_FAILURE } from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function addTagReducer (state = initialState, action) {
    switch (action.type) {
        case ADD_TAG:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case ADD_TAG_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case ADD_TAG_FAILURE:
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