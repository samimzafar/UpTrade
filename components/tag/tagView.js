import React, { useState, useRef, useEffect } from 'react';
import {
  BackHandler,
  View,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Swiper from 'react-native-swiper';
import { format } from 'date-fns';
import { normalize } from '../../helpers/NormalizeSize';
import { strings, isRTL } from '../../locales/i18n';
import { AnimalDisease } from './AnimalDisease';
import { AnimalHealth } from './AnimalHealth';
import { AnimalGender } from './AnimalGender';
import { AnimalPicture } from './AnimalPicture';
import { AnimalWeight } from './AnimalWeight';
import { Button_, Loader_ } from '../../components/shared/index';
import { SelectAnimalSize } from './SelectAnimalSize';
import { SelectAnimalAge } from './SelectAnimalAge';
import AnimalBreed from './AnimalBreed';
import AnimalBreedBulk from './AnimalBreedBulk';
import { isValidWeight } from '../../helpers/validations';
import { getValue, setValue } from '../../utilities/storageWrapper';
import {
  ADD_BULK_LOT,
  ASYNC_KEYS,
  GET_VACCINATION_LIST,
  USER_NAME,
} from '../../utilities/constants';
import { makeTag, logoutUser } from '../../utilities/sharedInstance';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import PagerView from 'react-native-pager-view';
import BulkAddition from './BulkAddition';
import BulkPayment from '../cart/BulkPayment';
import BulkReceipt from '../bulkReceipt/BulkReceipt';
import CheckoutBulk from './BulkCheckout';
import { fetchGet, fetchPost } from '../../utilities/APIManager';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SelectAnimalType from './SelectAnimalType';
import useNetInfoStatusHook from '../../hooks/CheckInternetHook';
import { addBulkLotDataForDbStore, addLotImageForDbStore, generateRandomId } from '../../utilities/Methods';
import RNFS from 'react-native-fs';
const { width, height } = Dimensions.get('window');
const TagView = (props) => {
  const netInfoSatus=useNetInfoStatusHook()
  const [categories, setCategories] = useState([]);
  const [newFarmer, setNewFarmer] = useState();
  const [selectedType, setSelectedType] = useState('');
  const [selectedHealth, setSelectedHealth] = useState('');
  const [selectedDisease, setSelectedDisease] = useState('');
  const [selectedPic, setSelectedPic] = useState();
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedWeight, setSelectedWeight] = useState('');
  const [selectedPhysique, setSelectedPhysique] = useState('');
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedBreed, setSelectedBreed] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [btnEnabled, setBtnEnabled] = useState(false);
  const [farmer, setFarmer] = useState('');
  const [advance, setAdvance] = useState(0);
  const [dots, setDots] = useState(8);
  const [selectedHealthDiv, setSelectedHealthDiv] = useState(false);
  const [loading, setLoading] = useState(true);
  const [animalImage, setAnimalImage] = useState('');
  const [selectedAnimalType, setSelectedAnimalType] = useState('');
  const [editItemIndex, setEditItemIndex] = useState(-1);
  const [isEditFlow, setIsEditFlow] = useState(false);
  const [itemToEdit, setItemToEdit] = useState('');
  const [alertPresent, setAlertPresent] = useState(false);
  const [swipeIndex, setSwipeIndex] = useState(6);
  const [selectedBreedBulk, setSelectedBreedBulk] = useState({ animalHeadCount: 10, selectedAnimals: [] });
  const [mutalbaAmount, setMutalbaAmount] = useState('');
  const [categoryCount, setCategoryCount] = useState({ A: 0, B: 0, C: 0, D: 0 });
  const [animalList, setAnimalList] = useState(props.animalList.data);
  const [animalCategoryID, setAnimalCategoryID] = useState(0);
  const [date, setDate] = useState(format(new Date(), 'MM/dd/yyyy'));
  const [demand, setDemand] = useState(0);
  const [isProfit, setIsProfit] = useState(false);
  const [percentage, setPercentage] = useState(0);
  const [difference, setDifference] = useState(0);
  const [comment, setComment] = useState('');
  const [totalAmount, setTotalAmount] = useState(0);
  const [userAgentID, setUserAgentID] = useState(0);
  const [checkOutLoading, setCheckOutLoading] = useState(false);
  const [swiperIndex, setSwiperIndex] = useState(6);
  const [buttonEnabledIndex, setButtonEnabledIndex] = useState(6);
  const [resetPrice, setResetPrice] = useState(false);
  const [previousSelectedType, setPreviousSelectedType] = useState(null);
  const [vaccinationResult, setVaccinationResult] = useState([]);
  const [vaccinationList, setVaccinationList] = useState([]);
  const [imageOffline, setImageOffline] = useState({});
  const [page, setPage] = useState(0);
  const swipeRef = useRef(null);
  const navigation = useNavigation();
  const route = useRoute();
  const paramOfflineFarmerData=route.params.offlineFarmerData
  const _pagerView = useRef(null)
  const getVaccinationList = async () => {
    try {
      setLoading(true);
      let response = await fetchGet(GET_VACCINATION_LIST);
      if (response.status === 200) {
        props.setVaccinationList(response.data);
        setVaccinationList(response.data);
      } else {
        props.setVaccinationList([]);
        setVaccinationList([]);
      }
    } catch (error) {
      props.setVaccinationList([]);
      setVaccinationList([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const initialize = async () => {
      if (!netInfoSatus) {
        const animalCategoryListing = await getValue(ASYNC_KEYS.ANIMAL_CATEGORIES_LISTING);
        const parseCategorydData=JSON.parse(animalCategoryListing)
        setAnimalList(parseCategorydData);
        const vaccinationData = await getValue(ASYNC_KEYS.VACCINATION_API_DATA);
        const parsedVaccinationData=JSON.parse(vaccinationData)
        setVaccinationList(parsedVaccinationData);
      }else{
        getVaccinationList();
      }

      props.animalCategoriesAction();

      navigation.setParams({
        cartCounter: props.cart.totalItems,
        handleCheckout: () => navigation.navigate('Checkout', { farmer }),
        handleLogout: () => setAlertPresent(true),
      });

      if (props.cart.cart.length > 0) {
        setSelectedAnimalType(props.cart.cart[0].goat_type);
      }

      setFarmer(route.params?.farmer ?? props.newFarmer);
      setIsEditFlow(route.params.isEditFlow);
      setEditItemIndex(route.params.editItemIndex);

      if (route.params.isEditFlow) {
        const itemToEdit = props.cart.cart[route.params.editItemIndex];
        setItemToEdit(itemToEdit);
        setSelectedTag({ value: itemToEdit.goat_tag_no, icon: 37 });
        setBtnEnabled(true);
        if (props.cart.cart.length === 1) {
          setSelectedAnimalType('');
        }
      }
    };

    initialize();
  }, []);

  useEffect(() => {
    if (swipeIndex !== 6) {
      navigation.setOptions({
        headerShown: true,
        headerBackVisible: false,
        headerLeft: () => (
          <TouchableOpacity onPress={handleBackButtonForSwiper}>
            <Image source={require('../../assets/images/Backward_arrow.png')} />
          </TouchableOpacity>
        ),
      });
    } else {
      navigation.setOptions({
        headerShown: true,
        headerBackVisible: true,
        headerLeft: () => <></>,
      });
    }
  }, [swipeIndex]);

  useEffect(() => {
    const onBackPress = () => {
      return handleBackButtonForSwiper();
    };

    BackHandler.addEventListener('hardwareBackPress', onBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    };
  }, [handleBackButtonForSwiper]);

  useEffect(() => {
   async function start(){
    if(netInfoSatus){
      if (props.animalList.data !== animalList) {
        setAnimalList(props.animalList.data);
      }
      const singleCreatedFarmer=await getValue(ASYNC_KEYS.NEW_CREATED_FARMER)
      const freshFarmer=JSON.parse(singleCreatedFarmer);
    }
   }

   start()
    setLoading(props.animalList.loading);
    setFarmer(route.params?.farmer ?? props.newFarmer);
    console.log('farmer:::::::::', props.newFarmer);
  }, [props]);
  const onPressAlertPositiveButton = () => {
    setAlertPresent(false)
    logoutUser(props.navigation);
  };

  const handleBackPressForSwiper = () => {
    let currentIndex = swipeIndex;
    console.log('CURRENT INDEX:::', currentIndex);
    let page = currentIndex < 6 ? currentIndex + 1 : 6;
    swipeRef?.current.scrollTo(page);
    setSwipeIndex(page)
    setBtnEnabled(true)
  };

  const handleBackButtonForSwiper = () => {
    console.log('Swiper Index::::', swipeIndex);
    if (swipeIndex != 6) {
      handleBackPressForSwiper();
      return true;
    }

    return false;
  }
  const onImageUploaded = (nextProps) => {
    setBtnEnabled(false)
    let { data, loading, error } = nextProps;
    console.log('Data ', data);
    if (data.status == 200) {
      setLoading(false)
      setBtnEnabled(true)
      var type = {
        value: 'pic',
        icon: animalImage,
        uploadedImage: data.image_url,
      };
      setSelectedPic(type)
    }
  }
  useEffect(() => {
    if(netInfoSatus){
      if (props.uploadAnimal.data !== selectedPic?.uploadedImage) {
        onImageUploaded(props.uploadAnimal);
      }
    }
    // if (props.uploadAnimal.data !== selectedPic?.uploadedImage) {
    //   onImageUploaded(props.uploadAnimal);
    // }
    if (props.cart.cart !== route.params?.cart) {
      navigation.setParams({
        cartCounter: props.cart.totalItems,
      });
    }
  }, [props.uploadAnimal, props.cart.cart]);

  const nextBtn = () => {
    let nextPage = page + 1;
    const imageToSelect=netInfoSatus ? selectedPic : imageOffline
    if (nextPage == 9 && selectedHealth.value == 'cross') {
      props.navigation.navigate('SingleAnimalPreview', {
        farmer: farmer,
        type: selectedType,
        health: selectedHealth,
        // pic: selectedPic,
        gender: selectedGender,
        weight: selectedWeight,
        physique: selectedPhysique,
        age: selectedAge,
        breed: selectedBreed,
        tag: selectedTag,
        price: selectedPrice,
        disease: selectedDisease,
        isEditFlow: isEditFlow,
        onEditItemIndex: editItemIndex,
        vaccinationResult: vaccinationResult,
        uploadedPicture:selectedPic,
        pic: imageOffline,
      });
    } else if (nextPage == 8 && selectedHealth.value == 'tick') {
      console.log('Loasdasdgsss ->', {
        farmer: farmer,
        type: selectedType,
        health: selectedHealth,
        // pic: selectedPic,
        // pic: imageToSelect,
        pic: imageOffline,
        gender: selectedGender,
        weight: selectedWeight,
        physique: selectedPhysique,
        age: selectedAge,
        breed: selectedBreed,
        tag: selectedTag,
        price: selectedPrice,
        disease: '',
        netInfoSatus,
        uploadedPicture:selectedPic
      });
      props.navigation.navigate('SingleAnimalPreview', {
        bulk: props.route.params.bulk,
        farmer: farmer,
        type: selectedType,
        health: selectedHealth,
        // pic: selectedPic,
        // pic: imageToSelect,
        gender: selectedGender,
        weight: selectedWeight,
        physique: selectedPhysique,
        age: selectedAge,
        breed: selectedBreed,
        tag: selectedTag,
        price: selectedPrice,
        disease: '',
        isEditFlow: isEditFlow,
        onEditItemIndex: editItemIndex,
        vaccinationResult: vaccinationResult,
        netInfoSatus:netInfoSatus,
        uploadedPicture:selectedPic,
        pic: imageOffline,
      });
    } else {
      setPage(prevPage => {
        const newPage = prevPage + 1;
        return newPage;
      });
      setBtnEnabled(false)
      _pagerView?.current.setPage(page+1)
      if (isEditFlow) {
        if (nextPage == 9 && selectedHealth.value == 'cross') {
          // setBtnEnabled(false)
        } else if (nextPage == 8 && selectedHealth.value == 'tick') {
          // setBtnEnabled(false)
        } else {
          if (
            nextPage == 2 &&
            selectedDisease == '' &&
            selectedHealth.value != 'tick'
          ) {
            // setBtnEnabled(false)
          } else{ 
            setBtnEnabled(true)
          }
        }
      }
    }
  }
  const nextBtnBulk = () => {
    if (categories?.length < 4) {
      return alert(
        ' Animal Categories not set for this animal type. Please contact Uptrade administrator.',
      );
    }
    let totalIndexes = 7;

    let currentIndex = swipeIndex;
    let currentPage = currentIndex >= 1 ? currentIndex - 1 : totalIndexes;
    if (currentIndex == buttonEnabledIndex){
      setButtonEnabledIndex(buttonEnabledIndex - 1)
    }

    if (currentPage == 9 && selectedHealth.value == 'cross') {
      props.navigation.navigate('SingleAnimalPreview', {
        farmer: farmer,
        type: selectedType,
        health: selectedHealth,
        pic: selectedPic,
        gender: selectedGender,
        weight: selectedWeight,
        physique: selectedPhysique,
        age: selectedAge,
        breed: selectedBreed,
        tag: selectedTag,
        price: selectedPrice,
        disease: selectedDisease,
        isEditFlow: isEditFlow,
        onEditItemIndex: editItemIndex,
        vaccinationResult: vaccinationResult,
        // uploadedPicture:selectedPic,
        // pic: imageOffline,
      });
    } else if (currentPage == 7) {
      addBulk();
    } else {
      setSwipeIndex(currentPage)
      setBtnEnabled(buttonEnabledIndex < currentPage ? true : false)
      swipeRef.current.scrollTo(currentPage);
      console.log('Swiper index ' + swipeIndex);
      return;
    }
  }
  const addBulk = async () => {
    try {
      setCheckOutLoading(true)
      let selectedCategory = [];
      if (parseInt(demand) < parseInt(advance)) {
        setCheckOutLoading(false)
        alert("Advance can't be greater than total amount.");
        return;
      }
      if (categoryCount?.A.count > 0) {
        let object = {
          id: categoryCount?.A?.id,
          total_animal: categoryCount?.A?.count,
          total_price: categoryCount?.A?.price,
        };
        selectedCategory.push(object);
      }
      if (categoryCount?.B.count > 0) {
        let object = {
          id: categoryCount?.B?.id,
          total_animal: categoryCount?.B?.count,
          total_price: categoryCount?.B?.price,
        };
        selectedCategory.push(object);
      }
      if (categoryCount?.C.count > 0) {
        let object = {
          id: categoryCount?.C?.id,
          total_animal: categoryCount?.C?.count,
          total_price: categoryCount?.C?.price,
        };
        selectedCategory.push(object);
      }
      if (categoryCount?.D.count > 0) {
        let object = {
          id: categoryCount?.D?.id,
          total_animal: categoryCount?.D?.count,
          total_price: categoryCount?.D?.price,
        };
        selectedCategory.push(object);
      }
      // console.log('selectedCategory:::', selectedCategory);
      let selectedBreed = [];
      selectedBreedBulk?.selectedAnimals.forEach(element => {
        if (element?.count > 0) {
          let object = { id: element?.id, total_animal: element?.count };
          selectedBreed.push(object);
        }
      });
      let lot = { breed: selectedBreed, category: selectedCategory };
      const OfflineFarmerId=generateRandomId()
      let data = {
        agent_id: userAgentID,
        animal_type: animalCategoryID,
        village_id: farmer?.village_id || 5,
        total_animal: String(selectedBreedBulk?.animalHeadCount),
        demand_amount: parseInt(demand),
        total_amount: parseInt(totalAmount),
        advance: parseInt(advance),
        image_url: selectedPic?.uploadedImage == undefined ? null : selectedPic?.uploadedImage,
        status: 'accepted',
        comments: comment,
        lot: lot,
      };
      if (netInfoSatus) {
        const singleCreatedFarmer=await getValue(ASYNC_KEYS.NEW_CREATED_FARMER)
        const freshFarmer=JSON.parse(singleCreatedFarmer);
        // setNewFarmer(freshFarmer)
        data = {
          ...data,
          farmer_id: farmer?.user_id || freshFarmer?.user_id
        };
        let response = await fetchPost(ADD_BULK_LOT, data);
        if (response.status == 201) {
          props.getFarmerDetail(farmer?.user_id||freshFarmer?.user_id),
            props.homeActionAPI('', 0, userAgentID);
          setTimeout(() => {
            props.navigation.navigate('Home');
            setCheckOutLoading(false)
          }, 1000);
        } else {
          console.log('Bulk Added Response Fail::', response);
          setCheckOutLoading(false)
        }
      } else { 
        const lotOfflineId = generateRandomId();
        data = {
          ...data,
          lot_offline_id: lotOfflineId,
          ...(farmer?.user_id
            ? farmer.user_id.includes('offline')
              ? { farmer_offline_id: farmer.user_id }
              : { farmer_id: farmer.user_id }
            : { farmer_offline_id: paramOfflineFarmerData.offline_id })
        };
        await addBulkLotDataForDbStore(data)
        await addLotImageForDbStore(imageOffline, lotOfflineId)
        alert(strings('bulk_reciepts.saved_successfully'));
        setTimeout(() => {
          props.navigation.navigate('Home');
          setCheckOutLoading(false);
        }, 3000);
      }
    } catch (error) {
      console.log('Catch Fail', response);
      setCheckOutLoading(false)
    }
  }
  const onSlectedType = async (text, icon, id, categories) => {
    const type = { value: text, icon: icon };
    setAnimalCategoryID(id)
    setCategories(categories)
    setSelectedType(type)
    setBtnEnabled(true)
    setSelectedType((prevSelectedType) => {
      if (prevSelectedType?.value !== text) {
          setBtnEnabled(false);
      }
      return type;
  });

    
  }
  const onselectedHealth = (selectedHealth, vaccinations) => {
    const healthType = selectedHealth === 1 ? 'tick' : 'cross';
    setSelectedHealth({ value: healthType });
    const isButtonEnabled = selectedHealth !== -1 && vaccinationList?.length == vaccinations?.length;
    setBtnEnabled(isButtonEnabled);
  
    setSelectedHealthDiv(false);
    setDots(selectedHealth === 1 ? 8 : 9);
    setVaccinationResult(vaccinations);
  };
  
  const onselectedDisease = (text, icon) => {
    var type = { value: text, icon: icon };
    if (text.length > 0) {
      setSelectedDisease(type)
      setBtnEnabled(true)
    } else {
      setSelectedDisease('')
      setBtnEnabled(false)
    }
  }

  function onQuantityAdd() {
    setBtnEnabled(true)
  }

  function onselectedGender(text, icon) {
    var type = { value: text, icon: icon };
    setSelectedGender(type)
    setBtnEnabled(true)
  }
  function onselectedWeight(text, icon) {
    var type = { value: text, icon: icon };

    if (text.length > 0 && isValidWeight(text)) {
      setSelectedWeight(type)
      setBtnEnabled(true)
      performTagAction()
    } else {
      setSelectedWeight('')
      setBtnEnabled(false)
    }
  }
  function onselectedSize(text, icon) {
    var type = { value: text, icon: icon };
    setSelectedPhysique(type)
    setBtnEnabled(true)
  }
  function onselectedAge(text, icon) {
    var type = { value: text, icon: icon };

    if (text.length > 0) {
      setSelectedAge(type)
      setBtnEnabled(true)
    } else {
      setSelectedAge('')
      setBtnEnabled(false)
    }
  }
  function onselectedBreed(text, icon) {
    var type = { value: text, icon: icon };

    if (text.length > 0) {
      setSelectedBreed(type)
      setBtnEnabled(true)
    } else {
      setSelectedBreed('')
      setBtnEnabled(false)
    }
  }
  const handleImageOffline = (imageFileObject) => {
    // if(!netInfoSatus){
      setImageOffline(imageFileObject);
      console.log('Avatar Source in Parent:', imageFileObject);
      setBtnEnabled(true)
    // }
  };
  async function performTagAction() {
    const type = selectedType.value;
    const gender = selectedGender.value;
    const weight = selectedWeight.value;
    const agentName = await getValue(USER_NAME, '');

    const tag = makeTag(
      farmer.cnic,
      farmer.username,
      type,
      gender,
      weight,
      props.cart.cart,
      farmer.tags,
      agentName,
    );

    var tagVal = { value: tag, icon: 37 };
    setSelectedTag(tagVal)
    setBtnEnabled(true)
  }
  const singleView = () => {
    return (
      <PagerView
        ref={_pagerView}
        initialPage={0}
        style={{ backgroundColor: 'transparent', flex: 4 }}
        showPageIndicator={true}
        layoutDirection="ltr"
      >
        <View>
          <SelectAnimalType
            onEditItem={itemToEdit}
            defaultSelection={selectedAnimalType}
            onSelectType={(text, icon, id, item) => {
              onSlectedType(text, icon, id, item?.categories);
            }}
            data={animalList}
          />
        </View>
        <View>
          <AnimalHealth
            onEditItem={itemToEdit}
            onselectHealth={(selectedHealth, vaccinations) => {
              onselectedHealth(selectedHealth, vaccinations);
            }}
            // vaccinationList={props.vaccinationList}
            vaccinationList={vaccinationList}
          />
        </View>

        {selectedHealth.value == 'tick' ? (
          <View>
            <AnimalPicture
              uploadAnimal={props.uploadAnimal}
              uploadAnimalImageAPI={text =>
                  props.uploadAnimalImageAPI(text)
              }
              isBulk={false}
              onEditItem={itemToEdit}
              onselectPic={text => {
                onselectedPicBulk(text);
              }}
              onAvatarSourceChange={handleImageOffline}
            />
          </View>
        ) : (
          <View>
            <AnimalDisease
              onEditItem={itemToEdit}
              onselectDisease={(text, icon) => {
                onselectedDisease(text, icon);
              }}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          props.route.params.bulk ? (
            <View>
              <BulkAddition onQuantityAdd={onQuantityAdd} />
            </View>
          ) : (
            <View>
              <AnimalGender
                onEditItem={itemToEdit}
                onselectGender={(text, icon) => {
                  onselectedGender(text, icon);
                }}
              />
            </View>
          )
        ) : (
          <View>
            <AnimalPicture
              uploadAnimal={props.uploadAnimal}
              uploadAnimalImageAPI={text =>
                props.uploadAnimalImageAPI(text)
              }
              isBulk={false}
              onEditItem={itemToEdit}
              onselectPic={text => {
                onselectedPicBulk(text);
              }}
              onAvatarSourceChange={handleImageOffline}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          <View>
            <AnimalWeight
              onEditItem={itemToEdit}
              onSelectWeight={(text, icon) => {
                onselectedWeight(text, icon);
              }}
            />
          </View>
        ) : (
          <View>
            <AnimalGender
              onEditItem={itemToEdit}
              onselectGender={(text, icon) => {
                onselectedGender(text, icon);
              }}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          <View>
            <SelectAnimalSize
              onEditItem={itemToEdit}
              onSelectSize={(text, icon) => {
                onselectedSize(text, icon);
              }}
            />
          </View>
        ) : (
          <View>
            <AnimalWeight
              onEditItem={itemToEdit}
              onSelectWeight={(text, icon) => {
                onselectedWeight(text, icon);
              }}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          <View>
            <SelectAnimalAge
              onEditItem={itemToEdit}
              onSelectAge={(text, icon) => {
                onselectedAge(text, icon);
              }}
            />
          </View>
        ) : (
          <View>
            <SelectAnimalSize
              onEditItem={itemToEdit}
              onSelectSize={(text, icon) => {
                onselectedSize(text, icon);
              }}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <AnimalBreed
              onEditItem={itemToEdit}
              onSelectBreed={(text, icon) => {
                onselectedBreed(text, icon);
              }}
              animalCategoryID={animalCategoryID}
            />
          </View>
        ) : (
          <View>
            <SelectAnimalAge
              onEditItem={itemToEdit}
              onSelectAge={(text, icon) => {
                onselectedAge(text, icon);
              }}
            />
          </View>
        )}
        {selectedHealth.value == 'tick' ? (
          <View></View>
        ) : (
          <View>
            <AnimalBreed
              onEditItem={itemToEdit}
              onSelectBreed={(text, icon) => {
                onselectedBreed(text, icon);
              }}
              animalCategoryID={animalCategoryID}
            />
          </View>
        )}
      </PagerView>
    );
  }
  const onselectedBreedBulk = (totalheadCount, totalObject) => {
    console.log('Testlog of', totalObject);

    let obj = { animalHeadCount: totalheadCount, selectedAnimals: totalObject };
    setSelectedBreedBulk(obj)
    setBtnEnabled(totalheadCount > 0 ? true : false)
  }
  function onConfirmPayment(demand, isProfit, percentage, amountDifference, comment) {
    setBtnEnabled(parseInt(demand) > 0 ? true : false)
    setDemand(demand)
    setIsProfit(isProfit)
    setPercentage(percentage)
    setDifference(amountDifference)
    setComment(comment)
  }

  function checkout(advance, totalAmount, agent_id) {
    setBtnEnabled(true)
    setAdvance(advance)
    setTotalAmount(totalAmount)
    setUserAgentID(agent_id)
  }
  function onQuantityAddBulk(categoryCount) {
    setCategoryCount(categoryCount)
    setBtnEnabled(categoryCount?.A?.count +
      categoryCount?.B?.count +
      categoryCount?.C?.count +
      categoryCount?.D?.count ==
      selectedBreedBulk?.animalHeadCount
      ? true
      : false)
    console.log('Category Receieved ');
    console.log(categoryCount);
  }
  function onselectedPicBulk(type) {
    setBtnEnabled(false)
    setSelectedPic(type)
  }
  const bulkView = () => (
      <Swiper
        scrollEnabled={false}
        ref={swipeRef}
        index={6}
        paginationStyle={{
          position: 'absolute',
          top: swipeIndex != 1 ? normalize(-500) : normalize(-568),
        }}
        onIndexChanged={index => setSwiperIndex(index)}
        showsButtons={false}
        showPageIndicator={true}
        activeDotColor={'#E25929'}
        activeDotStyle={{ height: 8, width: 20 }}
        dotStyle={{ height: 8, width: 20 }}
        horizontal={true}
        style={{ marginTop: 20 }}
        loop={false}>
        <SelectAnimalType
          onEditItem={itemToEdit}
          defaultSelection={selectedAnimalType}
          onSelectType={(text, icon, id, item) => {
            onSlectedType(text, icon, id, item?.categories);
          }}
          data={animalList}
        />

        <AnimalBreedBulk
          onEditItem={itemToEdit}
          onselectedBreedBulk={(totalheadCount, totalObject) => {
            onselectedBreedBulk(totalheadCount, totalObject);
          }}
          animalCategoryID={animalCategoryID}
          categories={categories}
          selectedType={selectedType}
          netInfoSatus={netInfoSatus}
        />

        <BulkAddition
          selectedBreedBulk={selectedBreedBulk}
          selectedType={selectedType}
          onQuantityAdd={data => onQuantityAddBulk(data)}
          btnEnabled={() => setBtnEnabled(false)}
          categories={categories}
        />
        <AnimalPicture
          uploadAnimal={props.uploadAnimal}
          uploadAnimalImageAPI={text => props.uploadAnimalImageAPI(text)}
          isBulk={true}
          onEditItem={itemToEdit}
          onselectPic={text => {
            setSelectedPic(text)
          }}
          selectedType={selectedType}
          onAvatarSourceChange={handleImageOffline}
        />

        <BulkPayment
          onConfirmPayment={(
            demand,
            isProfit,
            percentage,
            difference,
            comment,
          ) =>
            onConfirmPayment(
              demand,
              isProfit,
              percentage,
              difference,
              comment,
            )
          }
          selectedType={selectedType}
          categoryCount={categoryCount}
          swiperIndex={swiperIndex}
        />

        <BulkReceipt
          selectedPic={selectedPic}
          imageOffline={imageOffline}
          navigation={props.navigation}
          onConfirmReceipt={isConfirmed => {
            if (isConfirmed) nextBtnBulk();
          }}
          getFarmerDetail={farmer_id => props.getFarmerDetail(farmer_id)}
          selectedType={selectedType}
          categoryCount={categoryCount}
          mutalbaAmount={mutalbaAmount}
          demand={demand}
          difference={difference}
          isProfit={isProfit} 
          percentage={percentage}
          netInfoSatus={netInfoSatus}
          paramFarmerId={paramOfflineFarmerData?.offline_id}
          advance={advance}
          animalCategoryID={animalCategoryID}
          comment={comment}
          farmer={farmer}
          selectedBreedBulk={selectedBreedBulk}
          date={date}
        />

        <CheckoutBulk
          checkout={(advance, totalAmount, agent_id) => {
            checkout(advance, totalAmount, agent_id);
          }}
          selectedType={selectedType}
          categoryCount={categoryCount}
          date={date}
          demand={demand}
          farmer={farmer}
          selectedPic={selectedPic}
          selectedBreedBulk={selectedBreedBulk}
          imageOffline={imageOffline}
          netInfoSatus={netInfoSatus}
          paramOfflineFarmerData={paramOfflineFarmerData}
        />
      </Swiper>
)
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        flexDirection: 'column',
      }}>
      <CustomLogoutAlert
        displayAlert={alertPresent}
        displayAlertIcon={true}
        alertTitleText={'Alert Title from Props'}
        alertMessageText={strings('app.logout_txt')}
        displayPositiveButton={true}
        positiveButtonText={strings('farmer_registration.yes_')}
        displayNegativeButton={true}
        negativeButtonText={strings('farmer_registration.no_')}
        onPressPositiveButton={onPressAlertPositiveButton}
        onPressNegativeButton={() => {
          setAlertPresent(false)
        }}
      />

      {props.route.params.bulk ? (
        loading == true ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Loader_ />
          </View>
        ) : animalList.length > 0 ? (
          bulkView()
        ) : (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Loader_ />
          </View>
        )
      ) : loading == true ? (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Loader_ />
        </View>
      ) : animalList.length > 0 ? (
        singleView()
      ) : (
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Loader_ />
        </View>
      )}
      {swipeIndex != 1 && (
        <View
          style={{
            marginBottom: 20,
            height: normalize(50),
            marginStart: normalize(20),
            marginEnd: normalize(20),
          }}>
          <Button_
            style={{
              justifyContent: 'center',
              width: width - 80,
            }}
            isEnabled={btnEnabled}
            isImgBtn={true}
            onPress={() => {
              return props.route.params.bulk
                ? nextBtnBulk()
                : nextBtn()
            }}
            text=""
            isBorder={true}
          />
        </View>
      )}
      {checkOutLoading ? <Loader_ /> : null}
    </View>
  );
}
export default TagView