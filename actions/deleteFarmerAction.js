import {
    DELETE_FARMER,
    DELETE_FARMER_SUCCESS,
    DELETE_FARMER_FAILURE,
    BASE_URL_TEST,
    DELETE_FARMER_API,
} from '../utilities/constants'
import axios from "axios"

var endpoint = BASE_URL_TEST + DELETE_FARMER_API;
var headers = {
    "Content-Type": "application/json",
    "Authorization": "123456",
}

const deleteFarmerAPI = (farmer_id) => (

    dispatch => {
        dispatch(deleteFarmer())

        console.log("data is: " + farmer_id);

        var data = {
            farmer_id: farmer_id
        }

        axios.post(endpoint, data, { headers: headers })
            .then(json => {
                //console.log("Get Farmer api then" + JSON.stringify(json.data));
                dispatch(deleteFarmerSuccess(json.data))
            })
            .catch(error => {
                dispatch(deleteFarmerFailure(error.message))
            })
    }
)

const deleteFarmer = () => ({
    type: DELETE_FARMER
})

const deleteFarmerSuccess = (data) => ({
    type: DELETE_FARMER_SUCCESS,
    loading: false,
    data: data
})

const deleteFarmerFailure = (error) => ({
    type: DELETE_FARMER_FAILURE,
    loading: false,
    error: error
})

export default deleteFarmerAPI
