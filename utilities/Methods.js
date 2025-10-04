import NetInfo from '@react-native-community/netinfo';
import { getValue, setValue } from './storageWrapper';
import { ASYNC_KEYS } from './constants';
import { BreedImagesList } from '../assets/images';
export const internetStatusHandler = async () => {
  try {
    const netInfoState = await NetInfo.fetch();
    return netInfoState;
  } catch (error) {
    console.error('Error checking internet connection:', error);
    return false;
  }
};


export function generateRandomId() {
  const randomNumber = Math.floor(Math.random() * 9000000000) + 1000000000;
  return `offline_${randomNumber}`;
  // return randomNumber;
}

export const addFarmerForDBStore = async (data) => {
  try {
    const existingData = await getValue(ASYNC_KEYS.FARMER_LIST_FOR_DB_STORE);
    let farmerListForDBStore = existingData ? JSON.parse(existingData) : [];
    farmerListForDBStore.push(data);
    await setValue(ASYNC_KEYS.FARMER_LIST_FOR_DB_STORE, JSON.stringify(farmerListForDBStore));
  } catch (error) {
    console.error("Error updating farmer list:", error);
  }
}


export const addAnimalForDbStore = async (newAnimalData) => {
  try {
    // Get the existing list from async storage
    const animalListForDbStore = await getValue(ASYNC_KEYS.ANIMAL_LIST_FOR_DB_STORE);
    // Parse the stored data or initialize an empty object
    const parsedData = animalListForDbStore ? JSON.parse(animalListForDbStore) : { lots: [] };
    // Add the new animal to the list
    parsedData.lots.push(newAnimalData);
    
    // Save the updated list back to async storage
    await setValue(ASYNC_KEYS.ANIMAL_LIST_FOR_DB_STORE, JSON.stringify(parsedData));
  } catch (error) {
    console.error('Failed to add animal to list:', error);
  }
};

export const addAnimalImageForDbStore = async (animalImageObject, animalOfflineId) => {
  try {
    const bulkAnimalImagesOffline = await getValue(ASYNC_KEYS.MULTIPLE_ANIMAL_IMAGES_LIST_FOR_DB_STORE);
    const parsedBulkAnimalImages = bulkAnimalImagesOffline ? JSON.parse(bulkAnimalImagesOffline) : [];
    parsedBulkAnimalImages.push({
      image: animalImageObject,
      animal_offline_id: animalOfflineId
    });
    await setValue(ASYNC_KEYS.MULTIPLE_ANIMAL_IMAGES_LIST_FOR_DB_STORE, JSON.stringify(parsedBulkAnimalImages));
  } catch (error) {
    console.error('Failed to add animal image to list:', error);
  }
};


export const addBulkLotDataForDbStore = async (newBulkLotData) => {
  try {
    const bulkLotDataForDbStore = await getValue(ASYNC_KEYS.SAVE_BULK_LOT_DATA_FOR_DB);
    const parsedData = bulkLotDataForDbStore ? JSON.parse(bulkLotDataForDbStore) : { lots: [] };
    parsedData.lots.push(newBulkLotData);
    await setValue(ASYNC_KEYS.SAVE_BULK_LOT_DATA_FOR_DB, JSON.stringify(parsedData));
  } catch (error) {
    console.error('Failed to add bulk lot data to list:', error);
  }
};

export const addLotImageForDbStore = async (lotImageObject, lotOfflineId) => {
  try {
    const bulkLotImagesOffline = await getValue(ASYNC_KEYS.BULK_LOT_IMAGES_FOR_DB);
    const parsedBulkLotImages = bulkLotImagesOffline ? JSON.parse(bulkLotImagesOffline) : [];
    parsedBulkLotImages.push({
      image: lotImageObject,
      lot_offline_id: lotOfflineId
    });
    await setValue(ASYNC_KEYS.BULK_LOT_IMAGES_FOR_DB, JSON.stringify(parsedBulkLotImages));
  } catch (error) {
    console.error('Failed to add lot image to list:', error);
  }
};



const toCamelCase = (str) => {
  return str
    .toLowerCase()
    .replace(/\s(.)/g, (match, group1) => group1.toUpperCase())
    .replace(/\s/g, '')
    .replace(/^(.)/, (match, group1) => group1.toLowerCase());
};

// Helper function to get local image path based on breed and categoryId
const getLocalImagePath = (breed, categoryId) => {
  const imageIndex = parseInt(categoryId) - 1;
  const categoryImages = BreedImagesList[imageIndex];
  const normalizedBreed = toCamelCase(breed);
  return categoryImages ? categoryImages[normalizedBreed] : null;
};

// Function to update breeds with local images
const updateBreedsWithLocalImages = (breeds, categoryId) => {
  return breeds.map(breed => ({
    ...breed,
    localImage: getLocalImagePath(breed.breed, categoryId),
  }));
};

// Function to get specific animal object and update breeds with local images
export const getUpdatedAnimalBreeds = (animalBreedId, parsedCombinedAnimalBreed) => {
  const specificAnimalObject = parsedCombinedAnimalBreed.find(animal => animal.id == animalBreedId);
  if (specificAnimalObject && specificAnimalObject.breeds && specificAnimalObject.breeds.length > 0) {
    return updateBreedsWithLocalImages(specificAnimalObject.breeds, specificAnimalObject.id);
  }
  return [];
};