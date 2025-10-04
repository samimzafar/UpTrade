import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Icons} from '../../assets/images';
import {strings} from '../../locales/i18n';
import BreedSelectionDropDown from '../../shared/bread-selection-drop-down';
import SelectionDropDown from '../../shared/selection-drop-down';
import TagInput from '../../shared/tag-input';
import {
  axiosPatch,
  fetchGet,
  uplaodImageToDB,
} from '../../utilities/APIManager';
import {disableGradient, gradientColors} from '../../utilities/colors';
import {
  ANIMAL_BREED_BY_CATEGORY,
  UPDATE_ANIMAL_DATA,
  animalType,
} from '../../utilities/constants';
import {showAlert} from '../../utilities/sharedInstance';
import {Loader_} from '../shared';
import CustomAlertComponent from '../shared/CustomAlertComponent';
import FilePickerModal from './../../shared/filePicker';
import {Gender, ageData, animalShape, diseaseData} from './data';
import styles from './styles';
export default function TagAnimalDetail({navigation, route}) {
  const healthData = route?.params?.data;
  const {animalData,isEdited} = route?.params;
  const [isLoading, setLoading] = useState(false);
  const [completeHealth, setCompleteHealth] = useState(healthData?.healthCheck);
  const showModal = useRef();
  const showBreedModel = useRef();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedBreed, setSelectedBreed] = useState(
    animalData?.goat_breed !== '' && animalData?.goat_breed !== undefined
      ? animalData?.goat_breed
      : null,
  );
  const [breedList, setBreedList] = useState([]);
  const [disease, setDisease] = useState(
    animalData?.goat_disease !== '' && animalData?.goat_disease !== undefined
      ? {type: animalData?.goat_disease}
      : null,
  );
  const [selectedGender, setSelectedGender] = useState(
    animalData?.goat_gender
      ? {
          type: animalData?.goat_gender,
          name:
            animalData?.goat_gender === 'male'
              ? 'tag_animal.gender_male_title'
              : animalData?.goat_gender === 'female'
              ? 'tag_animal.gender_female_title'
              : animalData?.gender === 'cast'
              ? 'tag_animal.gender_cast_title'
              : 'tag_animal.gender_herm_title',
        }
      : null,
  );
  const [selectedPhysique, setSelectedPhysique] = useState(
    animalData?.goat_fiziq ? {type: animalData?.goat_fiziq} : null,
  );
  const [selectedAge, setSelectedAge] = useState(animalData?.goat_age ?? null);
  const [weight, setWeight] = useState(animalData?.goat_weight ?? null);
  const [selectedImage, setSelectedImage] = useState(null);
  const showFilePicker = useRef();
  useEffect(async () => {
    getAnimalBreeds();
  }, []);
  const getAnimalBreeds = async () => {
    const response = await fetchGet(
      ANIMAL_BREED_BY_CATEGORY + animalData?.animal_type,
    );
    if (response?.status === 200 && response?.data)
      setBreedList(response?.data?.breeds);
  };
  const updateAnimalData = async () => {
    try {
      setLoading(true);
      let URL = null;
      if (selectedImage) {
        try {
          const resp = await uplaodImageToDB(selectedImage.uri);
          if (resp && resp?.data) URL = resp?.data?.image_url;
        } catch (error) {
          const resp = await uplaodImageToDB(selectedImage.uri);
          if (resp && resp?.data) URL = resp?.data?.image_url;
        }
      }
      const img =
        animalData?.goat_pic !== '' && animalData?.goat_pic !== null
          ? animalData?.goat_pic?.split(
              'http://staging.dplit.com:8080/goats/assets/goats/',
            )[
              animalData?.goat_pic?.split(
                'http://staging.dplit.com:8080/goats/assets/goats/',
              ).length - 1
            ]
          : '';
      var data = {
        goat_age: selectedAge,
        goat_gender: selectedGender.type,
        goat_weight: weight,
        goat_fiziq: selectedPhysique?.type,
        goat_breed: selectedBreed,
        goat_health: completeHealth,
        vaccinations: healthData.vaccinationResult,
        goat_disease: disease ? disease?.type : '',
        goat_type: animalType[animalData?.animal_type],
        animal_type: animalData?.animal_type,
        farmer_id: animalData?.farmer_id,
        goat_tag_no: animalData?.goat_tag_no,
        goat_image: URL ?? img,
      };
      const response = await axiosPatch(
        `${UPDATE_ANIMAL_DATA}${animalData?.goat_id}`,
        data,
      );
      console.log(response);
      setLoading(false);
      if (response?.status === 200) setShowSuccessModal(true);
      else showAlert('جانوروں کی تفصیلات کو اپ ڈیٹ کرنے سے قاصر ہے۔');
      setLoading(false);
    } catch (error) {
      showAlert('جانوروں کی تفصیلات کو اپ ڈیٹ کرنے سے قاصر ہے۔');
      setLoading(false);
    }
  };
  const onPressAlertPositiveButton = () => {
    setShowSuccessModal(false);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.titleText}>
          {strings('tag_animal.animal_tag_title')}
        </Text>
        <Text style={styles.castTitle}>{animalData?.goat_breed ?? '----'}</Text>
        <Text style={styles.tagTitle}>{animalData?.goat_tag_no}</Text>
        <TagInput
          shouldShowDropDown
          value={selectedGender ? strings(selectedGender?.name) : null}
          Icon={Icons.gender}
          title={strings('tag_animal.gender_title')}
          onPress={() => {
            setModalType(1);
            showModal?.current?.show();
          }}
        />
        <TagInput
          shouldShowDropDown
          Icon={Icons.animal}
          value={selectedBreed}
          onPress={() => {
            showBreedModel?.current?.show();
          }}
          title={strings('tag_animal.caste_title')}
        />
        <TagInput
          shouldShowDropDown
          Icon={Icons.age}
          value={selectedAge}
          onPress={() => {
            setModalType(2);
            showModal?.current?.show();
          }}
          hint={'(ماہ)'}
          title={strings('tag_animal.animal_weight_title')}
        />
        <TagInput
          shouldShowDropDown
          Icon={Icons.shape}
          physique={true}
          value={selectedPhysique?.type}
          title={strings('tag_animal.physique_title')}
          onPress={() => {
            setModalType(3);
            showModal?.current?.show();
          }}
        />

        <TagInput
          Icon={Icons.weight}
          title={strings('tag_animal.weight_input_title')}
          hint={'(کلو)'}
          value={weight}
          onChangeText={value => {
            const numericValue = value.replace(/^0|[^\d]/g, '');
            setWeight(numericValue);
          }}
        />
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Image
              source={Icons.health}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.label}>
              {strings('tag_animal.health_title')}
            </Text>
          </View>
          <View style={styles.btnContainer}>
            <TouchableOpacity
              onPress={() => {
                setDisease(null);
                setCompleteHealth('tick');
              }}>
              <Image
                source={
                  completeHealth === 'tick'
                    ? require('../../assets/images/VacFillTick.png')
                    : require('../../assets/images/VacTick.png')
                }
                style={styles.healthIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCompleteHealth('cross')}>
              <Image
                source={
                  completeHealth === 'cross'
                    ? require('../../assets/images/VacFillCross.png')
                    : require('../../assets/images/VacCross.png')
                }
                style={styles.healthIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
        {completeHealth === 'cross' && (
          <TagInput
            Icon={Icons.illness}
            title={strings('tag_animal.animal_disease')}
            value={disease?.type}
            shouldShowDropDown
            onPress={() => {
              setModalType(4);
              showModal?.current?.show();
            }}
          />
        )}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Image
              source={Icons.camera}
              resizeMode="contain"
              style={styles.icon}
            />
            <Text style={styles.label}>{strings('tag_animal.picture')}</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => showFilePicker?.current?.show()}>
            <ImageBackground
              source={{
                uri: selectedImage ? selectedImage?.uri : animalData?.goat_pic,
              }}
              style={styles.cameraDetail}
              resizeMode="cover">
              <Image
                source={Icons.camera}
                resizeMode="contain"
                style={styles.icon}
              />
            </ImageBackground>
          </TouchableOpacity>
        </View>

        <TagInput
          Icon={Icons.search}
          title={strings('tag_animal.initial_Category')}
          value={animalData?.initial_category}
          editable={false}
        />
        <TagInput
          Icon={Icons.search}
          title={strings('tag_animal.estimated_category')}
          value={animalData?.estimated_category}
          editable={false}
        />
      </ScrollView>
      <TouchableOpacity
        activeOpacity={0.9}
        disabled={
          !selectedGender || !selectedPhysique || !selectedAge || !weight
        }
        onPress={updateAnimalData}>
        <LinearGradient
          colors={
            !selectedGender || !selectedPhysique || !selectedAge || !weight
              ? disableGradient
              : gradientColors
          }
          style={styles.checkButton}>
          <Image
            source={Icons.tick}
            style={styles.tickIcon}
            resizeMode="contain"
          />
        </LinearGradient>
      </TouchableOpacity>
      <SelectionDropDown
        title={strings(
          modalType === 1
            ? 'tag_animal.gender_title'
            : modalType === 2
            ? 'tag_animal.animal_weight_title'
            : modalType === 3
            ? 'tag_animal.physique_title'
            : 'tag_animal.animal_disease',
        )}
        ref={showModal}
        data={
          modalType === 1
            ? Gender
            : modalType === 2
            ? ageData
            : modalType === 3
            ? animalShape
            : diseaseData
        }
        isTranslated={modalType === 2 || modalType === 4}
        selected={
          modalType === 1
            ? selectedGender?.type
            : modalType === 2
            ? selectedAge
            : modalType === 3
            ? selectedPhysique?.type
            : modalType === 4
            ? disease?.type
            : null
        }
        onSelection={item => {
          if (modalType === 1) setSelectedGender(item);
          else if (modalType === 2) setSelectedAge(item.type);
          else if (modalType === 3) setSelectedPhysique(item);
          else if (modalType === 4) setDisease(item);
        }}
      />
      <BreedSelectionDropDown
        data={breedList}
        title={strings('tag_animal.caste_title')}
        ref={showBreedModel}
        selected={selectedBreed}
        onSelection={setSelectedBreed}
      />
      <FilePickerModal
        ref={showFilePicker}
        onFilesSelected={value => {
          setSelectedImage(value);
        }}
      />
      <CustomAlertComponent
        displayAlert={showSuccessModal}
        displayAlertIcon={true}
        alertTitleText={'شکریہ' + '!'}
        alertMessageText={'جانوروں کی تفصیلات کو اپ ڈیٹ کر دیا گیا ہے۔'}
        displayPositiveButton={true}
        positiveButtonText={'OK'}
        displayNegativeButton={false}
        negativeButtonText={'CANCEL'}
        onPressPositiveButton={onPressAlertPositiveButton}
      />
      {isLoading && <Loader_ />}
    </View>
  );
}
