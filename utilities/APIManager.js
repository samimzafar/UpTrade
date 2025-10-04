import axios from 'axios';
import {BASE_URL_TEST, OFFLINE_ENDPOINTS, UPLOAD_ANIMAL_IMAGE_API} from './constants';
import createAxiosInstance from './createAxiosInstance';
import { showMessage } from 'react-native-flash-message';
const imageURL = BASE_URL_TEST + UPLOAD_ANIMAL_IMAGE_API;

export const fetchGet = async apiName => {
  let response = await fetch(`${BASE_URL_TEST}${apiName}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: '123456',
    },
  });
  let jsonResponse = await response.json();

  return jsonResponse;
};

export const fetchPost = async (apiName, data) => {
  let response = await fetch(`${BASE_URL_TEST}${apiName}`, {
    method: 'Post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: '123456',
    },
    body: JSON.stringify(data),
  });
  let jsonResponse = await response.json();

  return jsonResponse;
};

export const axiosPost = async (apiName, data) => {
  const headers = {
    "Content-Type": "application/json",
    "Authorization": "123456",
  }
  const response = await axios.post(apiName, data, { headers: headers })
  return response.data;
};


export const axiosPatch = async (apiName, data) => {
  console.log(`${BASE_URL_TEST}${apiName}`);
  const response = await axios({
    url: `${BASE_URL_TEST}${apiName}`,
    method: 'PATCH',
    data: data,
    headers: {
      'Content-Type': 'application/json',
      Authorization: '123456',
    },
  });
  return response.data;
};
export const uplaodImageToDB = async image => {
  const data = new FormData();
  data.append('image', {
    uri: image,
    type: 'image/jpeg',
    name: 'image',
  });
  console.log(JSON.stringify(data));
  const response = axios.post(imageURL, data, {
    headers: {'Content-Type': 'multipart/form-data'},
  });
  return response;
};



/// methods API


export const apiGetCall = async (endPoint, params, method = "GET") => {
  let url = BASE_URL_TEST + endPoint;
  try {
    const { data } = await createAxiosInstance({
      method: method || "GET",
      url: url,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "123456",
      },
      // data: params,
    });
    return { status: "success", payload: data };

  }
  catch (error) {
    if (error.message === "Network Error") {
      showMessage({
        message: "Connection Error",
        description: "Please check your internet connection.",
        type: "danger",
        position: "top",
      });
    } else {
      showMessage({
        message: "Something went wrong",
        description: error.message ?? error?.response?.data,
        type: "danger",
        position: "top",
      });
    }
    return { status: "error", error: error.message ?? error?.response?.data };
  }
  
}

export const apiPostCall = async (endPoint, params, method = "POST") => {
  let url = BASE_URL_TEST + endPoint;
  try {
    const res = await createAxiosInstance({
      method: method || "POST",
      url: url,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "123456",
      },
      data: params,
    });
    return { status: "success", payload: res.data };

  }
  catch (error) {
    if (error.message === "Network Error") {
      showMessage({
        message: "Connection Error",
        description: "Please check your internet connection.",
        type: "danger",
        position: "top",
      });
    } else {
      showMessage({
        message: "Something went wrong",
        description: error.message ?? error?.response?.data,
        type: "danger",
        position: "top",
      });
    }
    return { status: "error", error: error.message ?? error?.response?.data };
  }
  
}


export const apiFormPostCall = async ( {params,endPoint, method = "POST"}) => {
  // let url = BASE_URL_TEST + OFFLINE_ENDPOINTS.bulkFarmersRegistration;
  let url = BASE_URL_TEST + endPoint;
  try {
    const res = await createAxiosInstance({
      method: method || "POST",
      url: url,
      headers: {
        "Content-Type": "multipart/form-data",
        "Authorization": "123456",
      },
      data: params,
    });
    return { status: "200", payload: res.data };

  }
  catch (error) {
    if (error.message === "Network Error") {
      showMessage({
        message: "Connection Error",
        description: "Please check your internet connection.",
        type: "danger",
        position: "top",
      });
    } else {
      showMessage({
        message: "Something went wrong",
        description: error.message ?? error?.response?.data,
        type: "danger",
        position: "top",
      });
    }
    return { status: "error", error: error.message ?? error?.response?.data };
  }
  
}
