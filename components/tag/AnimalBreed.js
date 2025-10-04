import React, { useState, useEffect } from 'react';
import {
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  FlatList,
  View,
} from 'react-native';
import {
  AddFarmerStyle_,
  CommonStyle_,
  tagAnimal_,
} from '../../styles/index';
import { Button_, Loader_ } from '../shared/index';
import { strings, isRTL } from '../../locales/i18n';
import { normalize } from '../../helpers/NormalizeSize';
import {
  ANIMAL_BREED_BY_CATEGORY,
  IMAGE_BASE_URL,
  ASYNC_KEYS,
} from '../../utilities/constants';
import { getValue } from '../../utilities/storageWrapper';
import { TextFieldAnimal_ } from '../shared/index';
import {
  goatIcon,
  goat_breed_sindhi,
  goat_breed_tharee,
  goat_breed_barbary,
  goat_breed_camori,
  chechmark,
  notAvailable,
} from '../../utilities/images';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { fetchGet } from '../../utilities/APIManager';
import { getUpdatedAnimalBreeds, internetStatusHandler } from '../../utilities/Methods';

const AnimalBreed = (props) => {
  const [loading, setLoading] = useState(false);
  const [breed, setBreed] = useState('');
  const [editItem, setEditItem] = useState('');
  const [isBreedValid, setIsBreedValid] = useState(true);
  const [breedErrorMsg, setBreedErrorMsg] = useState('');
  const [selectedText, setSelectedText] = useState('');
  const [animalBreedList, setAnimalBreedList] = useState([]);
  const [isInternetReachable, setIsInternetReachable] = useState(false);
  useEffect(() => {
    const initialize = async () => {
      const netInfoState = await internetStatusHandler();
      setIsInternetReachable(netInfoState?.isInternetReachable);
      performAction(props);
      if (netInfoState?.isInternetReachable) {
        getAnimalBreedByCategory();
      } else {
        const animalBreedId = props.animalCategoryID;
        const combinedAnimalBreedArray = await getValue(ASYNC_KEYS.COMBINED_ANIMAL_BREED_ARRAY);
        const parsedCombinedAnimalBreed = JSON.parse(combinedAnimalBreedArray);
        const updatedBreeds = getUpdatedAnimalBreeds(animalBreedId, parsedCombinedAnimalBreed);
        setAnimalBreedList(updatedBreeds);
      }
    };
    initialize();
  }, [props.animalCategoryID]);

  useEffect(() => {
    const handlePropsChange = async () => {
      const netInfoState = await internetStatusHandler();
      if (props.animalCategoryID > 0 && props.animalCategoryID !== editItem?.animalCategoryID) {
        setEditItem({ ...editItem, animalCategoryID: props.animalCategoryID });
        if (netInfoState?.isInternetReachable) {
          getAnimalBreedByCategory();
        }
      }
    };
    handlePropsChange();
  }, [props]);

  const getAnimalBreedByCategory = async () => {
    const animalBreedId = props.animalCategoryID;
    try {
      setLoading(true);
      let response = await fetchGet(ANIMAL_BREED_BY_CATEGORY + animalBreedId);
      if (response.status === 200) {
        setAnimalBreedList(response.data.breeds);
      } else {
        setAnimalBreedList([]);
      }
    } catch (error) {
      setAnimalBreedList([]);
    } finally {
      setLoading(false);
    }
  };

  const performAction = (props) => {
    setSelectedText(props.onEditItem.goat_breed);
    setEditItem(props.onEditItem);
    if (props.onEditItem !== '') {
      performActionss(props.onEditItem.goat_breed);
    }
  };

  const performActionss = (genderVal) => {
    if (genderVal === 'tharee') {
      buttonPressed(genderVal, goat_breed_tharee);
    } else if (genderVal === 'sindhi') {
      buttonPressed(genderVal, goat_breed_sindhi);
    } else if (genderVal === 'barbary') {
      buttonPressed(genderVal, goat_breed_barbary);
    } else if (genderVal === 'camori') {
      buttonPressed(genderVal, goat_breed_camori);
    } else {
      onChangeBreed(genderVal);
    }
  };

  const buttonPressed = (text, icon) => {
    setBreed(text);
    setSelectedText(text);
    Keyboard.dismiss();
    props.onSelectBreed(text, icon);
  };

  const onChangeBreed = (breed) => {
    setBreed(breed);
    setSelectedText('');
    props.onSelectBreed(breed, null);
  };

  const _renderItem = ({ item }) => {
    const imageSource = isInternetReachable
      ? { uri: IMAGE_BASE_URL + item.image }
      : item.localImage || notAvailable;

    return (
      <View style={tagAnimal_.animalTypePic}>
        <TouchableOpacity
          onPress={() => buttonPressed(item?.breed, imageSource)}
        >
          {selectedText === item?.breed && (
            <Image
              style={tagAnimal_.checkmarkerStyle}
              resizeMode="contain"
              source={chechmark}
            />
          )}
          <Image
            style={{
              height: normalize(110),
              width: normalize(110),
              borderRadius: 5,
              backgroundColor: '#F6F6F6',
              borderWidth: 1,
              borderColor: 'grey',
            }}
            resizeMode="contain"
            source={imageSource}
          />
          <Text style={CommonStyle_.genderText}>{item?.breed_urdu}</Text>
        </TouchableOpacity>
        <View style={{ height: heightPercentageToDP(2) }} />
      </View>
    );
  };

  return (
    <View style={tagAnimal_.animalTypeMainBox}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text
          style={{
            ...tagAnimal_.labelText,
            fontFamily: 'Roboto-Bold',
            paddingHorizontal: widthPercentageToDP(4),
          }}
        >
          {strings('tag_animal.animal_breed_title')}
        </Text>
        <View style={{ height: heightPercentageToDP(5) }} />
        <FlatList
          data={animalBreedList}
          renderItem={_renderItem}
          keyExtractor={(item, index) => index.toString()}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          numColumns={2}
          style={{ paddingHorizontal: widthPercentageToDP(4) }}
        />
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 10,
            backgroundColor: 'transparent',
          }}
        >
          <TextFieldAnimal_
            backgroundStyle={{ height: 105, backgroundColor: 'transparent' }}
            errMessage={breedErrorMsg}
            autoCapitalize={'words'}
            isValid={isBreedValid}
            onChangeText={onChangeBreed}
            icon={goatIcon}
            onSubmitEditing={() => {}}
            value={breed}
            maxLength={25}
            editable={false}
          />
        </View>
      </ScrollView>

      {loading && <Loader_ />}
    </View>
  );
};

export default AnimalBreed;
