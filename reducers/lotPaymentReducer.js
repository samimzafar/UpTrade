import {
    LOT_PAYMENT,
    LOT_PAYMENT_SUCCESS,
    LOT_PAYMENT_FAILURE
} from "../utilities/constants";

const initialState = {
    loading: true,
    error: null,
    data: []
}

export default function lotPaymentReducer(state = initialState, action) {
    switch (action.type) {
        case LOT_PAYMENT:
            return {
                ...state,
                loading: true,
                error: null,
                data: []
            }
        case LOT_PAYMENT_SUCCESS:
            return {
                ...state,
                loading: false,
                error: null,
                data: action.data
            }
        case LOT_PAYMENT_FAILURE:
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