import { animalBreedApiJsonData } from "../dummyData/AnimalBreedApiJsonData";
import { animalBreedIDApiJsonData } from "../dummyData/AnimalBreedIDBasedApiJsonData";
import { animalCategoriesApiJsonData } from "../dummyData/AnimalCategoriesApiJson";
import { vaccinationApiJsonData } from "../dummyData/VaccinationApiJsonData";
import { villagesApiJsonData } from "../dummyData/VillagesApiJsonData";
import { apiFormPostCall, apiGetCall, apiPostCall, fetchGet } from "./APIManager"
import { ANIMAL_BREED_BY_CATEGORY, ANIMAL_BUYING_RULES, ASYNC_KEYS, BASE_URL_TEST, GET_ANIMAL_TYPE, GET_LOT_LISTING_API, GET_NALIST_API, GET_VACCINATION_LIST, OFFLINE_ENDPOINTS } from "./constants"
import { getValue, removeItemValue, setValue } from "./storageWrapper";

export function createFormData(data, formData = new FormData(), parentKey = '') {
    try {
        for (let key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key) && data[key] !== null && data[key] !== undefined) {
                const value = data[key];
                const formKey = parentKey ? `${parentKey}[${key}]` : key;
              if (key === 'selectedVillage') {
                    formData.append(`${parentKey}[navalue]`, value);

                }
                else if (key === 'profile_image') {
                    formData.append(`${parentKey}[profile_image]`, {
                        uri: value?.uri,
                        type: 'image/jpeg',
                        name: 'image.jpg',
                    });

                }
                else if (key == 'bisp') {
                    formData.append(formKey, value);
                }
                else if (key === 'allData') {
                    const allData = JSON.parse(value);
                    const animalTypes = ['cow', 'sheep', 'buffalo', 'goat'];
                    animalTypes.forEach(animal => {
                        ['without_teeth', 'two_teeth', 'four_teeth', 'six_teeth'].forEach(teethType => {
                            formData.append(`${parentKey}[${animal}_${teethType}]`, allData[animal]?.male[teethType] || '0');
                        });

                        ['female_' + animal].forEach(femaleAnimal => {
                            ['without_teeth', 'two_teeth', 'four_teeth', 'six_teeth'].forEach(teethType => {
                                formData.append(`${parentKey}[${femaleAnimal}_${teethType}]`, allData[animal]?.female[teethType] || '0');
                            });
                        });
                    });
                } else if (value instanceof File) {
                    formData.append(formKey, value);
                } else if (Array.isArray(value)) {
                    value.forEach((item, index) => {
                        const arrayKey = `${formKey}[${index}]`;
                        if (item instanceof File) {
                            formData.append(arrayKey, item);
                        } else if (typeof item === 'object' && !Array.isArray(item)) {
                            createFormData(item, formData, arrayKey);
                        } else {
                            formData.append(arrayKey, item);
                        }
                    });
                } else if (typeof value === 'object' && value !== null) {
                    createFormData(value, formData, formKey);
                } else {
                    formData.append(formKey, value);
                }
            }
        }

        return formData;
    } catch (error) {
        console.log(error, 'errorrr');

    }
}

export const postArrayDataInForm = async (dataArray) => {
    const data = new FormData();
    createFormData(dataArray, data, 'farmers')
    try {
        const response = await apiFormPostCall({ params: data, endPoint: OFFLINE_ENDPOINTS.bulkFarmersRegistration });
        await removeItemValue(ASYNC_KEYS.FARMER_LIST_FOR_DB_STORE)
        return response.payload.inserted[0]
    } catch (error) {
        console.log("🚀 ======> postArrayDataInForm catch:", error);
    }
};

// Function to post animal listing data and then bulk animal images
export const postOfflineAnimalDataAndImages = async () => {
    try {
        // Get animal listing data from async storage
        const animalListForDB = await getValue(ASYNC_KEYS.ANIMAL_LIST_FOR_DB_STORE);
        if (!animalListForDB) {
            console.error('No animal listing data found in async storage.');
            return;
        }
        let animalListingData = JSON.parse(animalListForDB);
        const animalListingResponse = await apiPostCall(OFFLINE_ENDPOINTS.bulkSingleAnimalLots, animalListingData);
        if (animalListingResponse.payload.status == 200||animalListingResponse.payload.status == 201) {
            // Get bulk animal images from async storage
            const bulkAnimalImagesOffline = await getValue(ASYNC_KEYS.MULTIPLE_ANIMAL_IMAGES_LIST_FOR_DB_STORE);
            if (!bulkAnimalImagesOffline) {
                console.error('====> No bulk animal images found in async storage.');
                return;
            }
            const parsedBulkAnimalImages = JSON.parse(bulkAnimalImagesOffline);
            // Create a new FormData instance
            const formData = new FormData();

            // Append each image to the FormData object
            parsedBulkAnimalImages.forEach((item, index) => {
                formData.append(`animal_images[${index}][image]`, {
                    uri: item.image.uri,
                    type: 'image/jpeg', // Adjust the type if necessary
                    name: `image_${index}.jpg`, // Adjust the name if necessary
                });
                formData.append(`animal_images[${index}][animal_offline_id]`, item.animal_offline_id);
            });
            const imagesResponse = await apiFormPostCall({ params: formData, endPoint: OFFLINE_ENDPOINTS.bulkAnimalImages });
            if (imagesResponse.payload.status ==200) {
                // Optionally, clear the stored data after successful uploads
                await removeItemValue(ASYNC_KEYS.ANIMAL_LIST_FOR_DB_STORE);
                await removeItemValue(ASYNC_KEYS.MULTIPLE_ANIMAL_IMAGES_LIST_FOR_DB_STORE);
            }
        }
    } catch (error) {
        console.error('Failed to post data and images:', error);
    }
};


// Function to post animal listing data and then bulk animal images
export const postBulkOfflineAnimalDataAndImages = async () => {
    try {
        // Get animal listing data from async storage
        const bulkLotDataForDbStore = await getValue(ASYNC_KEYS.SAVE_BULK_LOT_DATA_FOR_DB);
        if (!bulkLotDataForDbStore) {
            console.error('No bulk animal listing data found in async storage.');
            return;
        }
        let parsedBulkLotDataForDbStore = JSON.parse(bulkLotDataForDbStore);
        const bulkListingResponse = await apiPostCall(OFFLINE_ENDPOINTS.bulkMultipleAnimalLots, parsedBulkLotDataForDbStore);
        if (bulkListingResponse.payload.status == 200||bulkListingResponse.payload.status == 201) {
            const bulkLotImagesOffline = await getValue(ASYNC_KEYS.BULK_LOT_IMAGES_FOR_DB);
            if (!bulkLotImagesOffline) {
                console.error('====> No bulk lot animal images found in async storage.');
                return;
            }
            const parsedBulkLotAnimalImages = JSON.parse(bulkLotImagesOffline);
            const bulkLotImageForm = new FormData();
            // Append each image to the FormData object
            parsedBulkLotAnimalImages.forEach((lotItem, index) => {
                bulkLotImageForm.append(`lot_images[${index}][image]`, {
                    uri: lotItem.image.uri,
                    type: 'image/jpeg',
                    name: `image_${index}.jpg`,
                });
                bulkLotImageForm.append(`lot_images[${index}][lot_offline_id]`, lotItem.lot_offline_id);
            });
            const lotBulkImagesResponse = await apiFormPostCall({ params: bulkLotImageForm, endPoint: OFFLINE_ENDPOINTS.bulkAnimalImages });
            if (lotBulkImagesResponse.payload.status ==200) {
                await removeItemValue(ASYNC_KEYS.SAVE_BULK_LOT_DATA_FOR_DB);
                await removeItemValue(ASYNC_KEYS.BULK_LOT_IMAGES_FOR_DB);
            }
        }
    } catch (error) {
        console.error('Failed to post data and images:', error);
    }
};


const fetchAndSaveApiData = async ({
    agentAsynID
}) => {
    try {
        const response = await fetchGet(
            GET_LOT_LISTING_API + '?agent_id=' + agentAsynID,
        );
        if (response.status == 200) {
            await setValue(ASYNC_KEYS.AGENT_LOT_LISTING,JSON.stringify(response.data))
        }

        const animalCategoryApiData = await getValue(ASYNC_KEYS.ANIMAL_CATEGORIES_API_DATA);
        const vaccinationDataList = await getValue(ASYNC_KEYS.VACCINATION_API_DATA);
        const villageListOffline = await getValue(ASYNC_KEYS.VILLAGES_LIST)
        const asyncAnimalCategoryData = await getValue(ASYNC_KEYS.ANIMAL_CATEGORIES_LISTING);
        const combinedAnimalBreedArray=await getValue(ASYNC_KEYS.COMBINED_ANIMAL_BREED_ARRAY)
        const animalBreedApiData = await getValue(ASYNC_KEYS.ANIMAL_BREEDS_API_DATA);

        const buyRulesResponse = await apiGetCall(ANIMAL_BUYING_RULES);
        if (buyRulesResponse?.status === "success") {
            const { data } = buyRulesResponse.payload;
            await setValue(ASYNC_KEYS.BUY_RULES_PERCENTAGE, data.acceptable_variance);
        }
        if (!animalCategoryApiData) {
            // const animalResponse = await apiGetCall(GET_ANIMAL_TYPE);
            const animalResponse = animalCategoriesApiJsonData;
            // if (animalResponse?.status === "success") {
            if (animalResponse?.status ==200) {
                // const { status, message, ...restData } = animalResponse.payload;
                const { status, message, ...restData } = animalResponse;
                await setValue(ASYNC_KEYS.ANIMAL_CATEGORIES_API_DATA, JSON.stringify(restData));
            }
        }

        if (!vaccinationDataList) {
            // const vaccinationResponse = await apiGetCall(GET_VACCINATION_LIST);
            const vaccinationResponse = vaccinationApiJsonData;
            // if (vaccinationResponse?.status === "success") {
            if (vaccinationResponse?.status ==200) {
                // await setValue(ASYNC_KEYS.VACCINATION_API_DATA, JSON.stringify(vaccinationResponse.payload.data));
                await setValue(ASYNC_KEYS.VACCINATION_API_DATA, JSON.stringify(vaccinationResponse.data));
            }
        }

        if (!villageListOffline) {
            const villageResponse =villagesApiJsonData;
            const villageList = villageResponse.na;
            await setValue(ASYNC_KEYS.VILLAGES_LIST, JSON.stringify(villageList));
            // const villageResponse = await apiPostCall(GET_NALIST_API, { user_id: agentAsynID });
            // const villageList = villageResponse.payload.na;
            // await setValue(ASYNC_KEYS.VILLAGES_LIST, JSON.stringify(villageList));
        }

        if (!asyncAnimalCategoryData) {
            const animalCategoriesResponse = animalCategoriesApiJsonData;
            const animalCategoriesListing = animalCategoriesResponse.data;
            await setValue(ASYNC_KEYS.ANIMAL_CATEGORIES_LISTING, JSON.stringify(animalCategoriesListing));
            // const animalCategoriesResponse = await apiGetCall(GET_ANIMAL_TYPE);
            // const animalCategoriesListing = await animalCategoriesResponse.payload.data;
            // await setValue(ASYNC_KEYS.ANIMAL_CATEGORIES_LISTING, JSON.stringify(animalCategoriesListing));
        }

        if (!animalBreedApiData || !combinedAnimalBreedArray) {
            const animalResponse = animalBreedApiJsonData;
            if (animalResponse?.status ==200) {
            // const animalResponse = await apiGetCall(ANIMAL_BREED_BY_CATEGORY);
            // if (animalResponse?.status === "success") {
                await setValue(ASYNC_KEYS.ANIMAL_BREEDS_API_DATA, JSON.stringify(animalResponse.data));
                const categoryIds = {
                    1: ASYNC_KEYS.GOAT_CATEGORY_OFFLINE_LIST,
                    2: ASYNC_KEYS.SHEEP_CATEGORY_OFFLINE_LIST,
                    3: ASYNC_KEYS.COW_CATEGORY_OFFLINE_LIST,
                    4: ASYNC_KEYS.BUFFALO_CATEGORY_OFFLINE_LIST
                };
                let animalBreedcombinedData=[]
                for (const [id, key] of Object.entries(categoryIds)) {
                    const categoryResponse = animalBreedIDApiJsonData[id];
                    if (categoryResponse?.status == 200) {
                    // const categoryResponse = await apiGetCall(`${ANIMAL_BREED_BY_CATEGORY}/${id}`);
                    // if (categoryResponse?.status === "success") {
                        // const animalData=categoryResponse.payload.data
                        const animalData=categoryResponse.data
                        await setValue(key, JSON.stringify(animalData));
                        animalBreedcombinedData.push({
                            id: animalData.id,
                            title: animalData.title,
                            slug: animalData.slug,
                            breeds: animalData.breeds
                        });
                        await setValue(ASYNC_KEYS.COMBINED_ANIMAL_BREED_ARRAY, JSON.stringify(animalBreedcombinedData)); 
                    }
                }
            }
        }
        // const response = await fetchGet(
        //     GET_LOT_LISTING_API + '?agent_id=' + agentAsynID,
        // );
        // if (response.status == 200) {
        //     await setValue(ASYNC_KEYS.AGENT_LOT_LISTING,JSON.stringify(response.data))
        // }

    } catch (error) {
        console.log("🚀 ====> fetchAndSaveData Error :", error);
        return
    }
};

export default {
    fetchAndSaveApiData
}