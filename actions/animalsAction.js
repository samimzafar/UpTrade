import { FETCH_ANIMALS } from '../utilities/constants';
import { getProducts } from '../../data';
export const fetchAnimals = () => dispatch => {
    const books = getProducts();
     dispatch({
        type: FETCH_ANIMALS,
        payload: books
    })
}