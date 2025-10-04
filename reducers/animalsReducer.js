import { FETCH_ANIMALS } from '../utilities/constants';
const initialState = {
    items: []
};
export default function(state = initialState, action) {
    switch(action.type){
        case FETCH_ANIMALS:
            return {
                ...state,
                items:action.payload
            }
        default:
            return state
    }
}