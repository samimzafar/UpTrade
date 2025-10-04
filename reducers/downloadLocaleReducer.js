
import { DOWNLOAD_LOCALE,
    DOWNLOAD_LOCALE_SUCCESS, 
    DOWNLOAD_LOCALE_FAILURE} from "../utilities/constants";

const initialState = {
    loading: false,
    error: null,
    lms: []
}

export default function downloadLocaleReducer (state = initialState, action) {
    switch (action.type) {
    case DOWNLOAD_LOCALE:
        return {
            ...state,
            loading: true,
            error: null,
            lms: []
        }
    case DOWNLOAD_LOCALE_SUCCESS:
        return {
            ...state,
            loading: false,
            error: null,
            lms: action.data
        }
    case DOWNLOAD_LOCALE_FAILURE:
        return {
            ...state,
            loading: false,
            error: action.error,
            lms: []
        }
    default:
        return state
    }
}
