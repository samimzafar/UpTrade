import {
    ADD_ANIMAL_IMAGE,
    ADD_ANIMAL_IMAGE_SUCCESS,
    ADD_ANIMAL_IMAGE_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    data: []
}

export default function uploadAnimalImageReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_ANIMAL_IMAGE:
            return {
                ...state,
                loading: false,
                error: null,
                data: []
            }
        case ADD_ANIMAL_IMAGE_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case ADD_ANIMAL_IMAGE_FAILURE:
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