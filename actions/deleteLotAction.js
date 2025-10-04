import {
    DELETE_LOT,
    DELETE_LOT_SUCCESS,
    DELETE_LOT_FAILURE,
    BASE_URL_TEST,
    DELETE_LOT_API,
} from '../utilities/constants'
import axios from "axios"

var endpoint = BASE_URL_TEST + DELETE_LOT_API;
var headers = {
    "Content-Type": "application/json",
    "Authorization": "123456",
}

const deleteLotAPI = (lot_id) => (

    async dispatch => {
        // dispatch(deleteLot())

        console.log("data is: " + lot_id);

        var data = {
            lot_id: lot_id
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
        console.log("Delete then" + JSON.stringify(respose.data));

        if (respose.data.status === 200) {
            dispatch(deleteLotSuccess(respose.data))
            return true;
        }
        dispatch(deleteLotFailure(respose.error.message))
        return false;

    }
)

const deleteLot = () => ({
    type: DELETE_LOT
})

const deleteLotSuccess = (data) => ({
    type: DELETE_LOT_SUCCESS,
    loading: false,
    data: data
})

const deleteLotFailure = (error) => ({
    type: DELETE_LOT_FAILURE,
    loading: false,
    error: error
})

export default deleteLotAPI
