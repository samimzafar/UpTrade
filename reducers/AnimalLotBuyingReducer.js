import { SET_ANIMAL_BREED_CATEGORY } from "../utilities/constants";
  
  const initialState = {
   animalBreedsList:[]
  };
  
  const AnimalLotBuyingReducer = (state = initialState, action) => {
    switch (action.type) {
      case SET_ANIMAL_BREED_CATEGORY: {
        return {
          ...state,
          animalBreedsList: action.animalBreedsList,
        };
      }
      default: {
        return state;
      }
    }
  };
  
  export default AnimalLotBuyingReducer;