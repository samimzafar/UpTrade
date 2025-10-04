import { SET_ANIMAL_BREED_CATEGORY } from "../utilities/constants";

  
  export const setAnimalBreedList = (animalBreedsList) => {
    return {
      type: SET_ANIMAL_BREED_CATEGORY,
      animalBreedsList: animalBreedsList
    };
  };