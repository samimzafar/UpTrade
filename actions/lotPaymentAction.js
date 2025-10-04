import {
    LOT_PAYMENT,
    LOT_PAYMENT_SUCCESS,
    LOT_PAYMENT_FAILURE,
    BASE_URL_TEST,
    UPDATE_LOT_PAYMENT_API,
} from '../utilities/constants'
import axios from "axios"

var endpoint = BASE_URL_TEST + UPDATE_LOT_PAYMENT_API;
var headers = {
    "Content-Type": "application/json",
    "Authorization": "123456",
}

const addLotPaymentAPI = (lot_id, amount) => (

    async dispatch => {
        // dispatch(deleteLot())

        console.log("data is: " + lot_id);

        var data = {
            lot_id: lot_id,
            amount: amount
        }

        const respose = await axios.post(endpoint, data, { headers: headers })
        // .then(json => {
        //     console.log("Delete then" + JSON.stringify(json.data));
        //     dispatch(deleteLotSuccess(json.data))
        //     return true;
        // })
        // .catch(error => {
        //     dispatch(deleteLotFailure(error.message))
        //     return false;
        // })
        console.log("UPDATE then" + JSON.stringify(respose.data));

        if (respose.data.status === 200) {
            dispatch(deleteLotSuccess(respose.data))
            return true;
        }
        dispatch(deleteLotFailure(respose.error.message))
        return false;

    }
)

const deleteLot = () => ({
    type: LOT_PAYMENT
})

const deleteLotSuccess = (data) => ({
    type: LOT_PAYMENT_SUCCESS,
    loading: false,
    data: data
})

const deleteLotFailure = (error) => ({
    type: LOT_PAYMENT_FAILURE,
    loading: false,
    error: error
})

export default addLotPaymentAPI
