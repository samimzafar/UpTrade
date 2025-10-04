import React, { useEffect, useState } from 'react';
import {
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StatusBar,
  View,
  SafeAreaView,
  BackHandler,
  DeviceEventEmitter,
  ScrollView,
} from 'react-native';

import { SearchInput_ } from '../../components/shared/index';
import { Loader_ } from '../shared/index';
import { strings } from '../../locales/i18n';
import { HomeStyle_, checkoutStyle_, CommonStyle_ } from '../../styles/index';
import { normalize } from '../../helpers/NormalizeSize';
import { setValue, getValue } from '../../utilities/storageWrapper';
import {
  FARMERS_OFFLINE,
  USER_ID,
  FARMER_ADDED_EVENT,
  OFFLINE_FARMERS_FOR_SYNC,
  OFFLINE_GOAT_FOR_SYNC,
  GET_LOT_LISTING_API,
  ASYNC_KEYS,
} from '../../../app/utilities/constants';
import ImageLoad from 'react-native-image-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { gradientOrange } from '../../utilities/colors';
import {
  logoutUser,
} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import DashBoardContainer from '../../containers/DashBoardContainer';
import FarmerSelectionPopUp from '../common/FarmerSelectionPopUp';
import { fetchGet } from '../../utilities/APIManager';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import OfflineService, {  postArrayDataInForm, postBulkOfflineAnimalDataAndImages, postOfflineAnimalDataAndImages } from '../../utilities/OfflineService';
import useNetInfoStatusHook from '../../hooks/CheckInternetHook';
import { internetStatusHandler } from '../../utilities/Methods';

const AgentHome = (props) => {
  const [userId, setUserId] = useState(0);
  const [name, setName] = useState('');
  const [data, setData] = useState([]);
  const [page_no, setPageNo] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasData, setHasData] = useState(true);
  const [offlinedata, setOfflinedata] = useState(0);
  const [currentjob, setCurrentjob] = useState(0);
  const [deletePressedFarmerId, setDeletePressedFarmerId] = useState(-1);
  const [alertPresent, setAlertPresent] = useState(false);
  const [alertPresentDelete, setAlertPresentDelete] = useState(false);
  const [itemToDelete, setItemToDelete] = useState({});
  const [active, setActive] = useState('farmer');
  const [modalVisible, setModalVisible] = useState(false);
  const [lotListing, setLotListing] = useState([]);
  const [bulkSearch, setBulkSearch] = useState(false);
  const [bulkSearchedList, setBulkSearchedList] = useState([]);
  const [isExistingFarmerFlow, setIsExistingFarmerFlow] = useState(false);
  const [bulkSearchName, setBulkSearchName] = useState('');
  const navigation = useNavigation();
  const netInfoSatus = useNetInfoStatusHook()
  const loadInitialFarmerData = async () => {
    const agentAsynID = await getValue(ASYNC_KEYS.AGENT_ID);
    setUserId(agentAsynID)
    const offline_data = await getValue(FARMERS_OFFLINE);
    if (offline_data) {
      const obj = JSON.parse(offline_data);
      const farmerListDB = await getValue(ASYNC_KEYS.FARMER_LIST_FOR_DB_STORE);
      if (farmerListDB) {
        setData(obj.reverse());
      } else {
        setData(obj);
      }
      setLoading(false);
      return
    }
    return;
  }
  useEffect(() => {
    setData(props.data.data.data)
    setHasData(true)
    setLoading(false);
  }, [props.data.data.data])
  async function start() {
    setLoading(true);
    const netInfoState = await internetStatusHandler()
    if (netInfoState?.isInternetReachable) {
      const agentAsynID = await getValue(ASYNC_KEYS.AGENT_ID);
      // await OfflineService.fetchAndSaveApiData({agentAsynID})
      const farmerListDB = await getValue(ASYNC_KEYS.FARMER_LIST_FOR_DB_STORE);
       if (farmerListDB)await postArrayDataInForm(JSON.parse(farmerListDB))
      await postOfflineAnimalDataAndImages()
      await postBulkOfflineAnimalDataAndImages()
      setUserId(agentAsynID)
      props.homeActionAPI(name, page_no, agentAsynID);
      await OfflineService.fetchAndSaveApiData({agentAsynID})
    } else {
      loadInitialFarmerData()
    }
  }
  
  useEffect(() => {
    start()
    syncInfo();
    const listener = DeviceEventEmitter.addListener(FARMER_ADDED_EVENT, () => {
      reload();
    });
    BackHandler.addEventListener('hardwareBackPress', handleBackButton);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
      listener.remove();
    };
  }, []);
  useEffect(() => {
    navigation.setParams({
      cartCounter: props.cart.totalItems,
      handleCheckout: () => navigation.navigate('Checkout', { farmer: farmer }),
      handleLogout: () => setAlertPresent(true),
      handleNewSync: () => uploadUsingQueue(),
    });
  }, [props.cart.totalItems, navigation]);

  useEffect(() => {
    if (props.data.error === 'Network Error') {
      setLoading(false);
      alert(strings('errors.no_internet_connection'));
    }

    // if (props.data !== props.data && props.data.data !== '') {
      // onGetComplete(props);
    // }

    if (props.deleteFarmers.data !== props.deleteFarmers.data) {
      onDeleteFarmer(props.deleteFarmers);
    }

    if (props.addFarmergoat !== props.addFarmergoat) {
      onGetDone(props);
    }
  }, [props.data, props.deleteFarmers, props.addFarmergoat]);


  const hideShowModal = () => {
    setModalVisible(!modalVisible)
  };
  const onNewKissanPress = () => {
    props.setNewFarmerBulk(true);
    addFarmer();
    hideShowModal();
  };
  const onExistingKissanPress = () => {
    props.navigation.navigate('ExistingFarmerForBulkAddition');
    hideShowModal();
  };
  const onPressAlertPositiveButton = () => {
    this.setState({ alertPresent: false });
    logoutUser(this.props.navigation);
  };

  const onPressAlertPositiveDeleteButton = () => {
    this.setState({ alertPresentDelete: false });
    const item = this.state.itemToDelete;
    this.setState({ loading: true });

    this.setState(
      {
        deletePressedFarmerId: item.index,
      },
      () => {
        this.props.deleteFarmerAAPI(item.item.user_id);
      },
    );
  };
  const uploadUsingQueue = () => {
    let user_count=0;
    let goat_count = 0;
    let offline_farmer_data = [];
    let offline_goat_data = []
    console.log('at 1');
    if (!pressed) {
      pressed = true;
      console.log('at 2');
      console.log('at 3');
      (async () => {
        offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
        offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);

        console.log('at 4');
        var user_data = JSON.parse(offline_farmer_data);
        var goat_data = JSON.parse(offline_goat_data);

        console.log('at 5');
        if (user_data == null) {
          user_data = [];
        }
        if (goat_data == null) {
          goat_data = [];
        }
        console.log('at 6');
        user_count = user_data.length;
        goat_count = goat_data.length;
        var total = user_count + goat_count;
        console.log('goat_count>>>>' + JSON.stringify(goat_data));

        console.log('at 7');
        // this.setState({ currentjob: this.state.currentjob + 1 });
        console.log('"example-job" has completed!' + this.state.currentjob);
        console.log('at 8');
        // if (this.state.currentjob == total)
        {
          console.log('at 9');
          add_farmer_goat_data();
        }

        console.log('at 10');
        if (user_count > 0) {
          console.log('at 11');
          for (var i = 0; i < user_count; i++) {
            console.log('at 12');
            var image_name = user_data[i].image_name;
            if (image_name) {
            }
          }
        }
        if (goat_count > 0) {
          console.log('at 13');
          for (var j = 0; j < goat_count; j++) {
            console.log('at 14');
          }
        }
      })();
    }
  }


  function onGetDone(props) {
    const { data, loading, error } = props.addFarmergoat;
    if (error == null && data != null) {
      if (data.status == '201') {
        setCurrentjob(0)
        setOfflinedata(0)
        setValue(OFFLINE_FARMERS_FOR_SYNC, JSON.stringify([]));
        setValue(OFFLINE_GOAT_FOR_SYNC, JSON.stringify([]));
        alert(strings('tag_animal.savebulkdata'));
        reload();
        syncInfo();
      }
    }
  }

  function onGetComplete(props) {
    const { data, loading, error } = props.data;
    if (data.status == 200) {
      setHasData(true)
      const arrayData = data.data;
      setValue(ASYNC_KEYS.FARMERS_OFFLINE, JSON.stringify(arrayData));
      setData(arrayData)
      props.setNewFarmer(arrayData[0]);
      setLoading(false)
    } else {
      setData([])
      setHasData(false)
      setLoading(false)
    }
  }

  function onDeleteFarmer(props) {
    const { data, loading, error } = props;
    setLoading(false)
    if (data.status == 200) {
      let famrmers = data;
      const result = famrmers.filter(
        (item, i) => i !== deletePressedFarmerId,
      );
      setData(result)
      console.log('farmer list res >>>>>' + JSON.stringify(result));
      setValue(FARMERS_OFFLINE, JSON.stringify(result));
    }
  }

  const handleBackButton = () => {
    BackHandler.exitApp();
    return true;
  }
  const getBulkListing = async () => {
    try {
      lotListing.length == 0 && setLoading(true);
      let response = await fetchGet(
        GET_LOT_LISTING_API + '?agent_id=' + userId,
      );
      if (response.status == 200) {
        setLotListing(response.data)
        setLoading(false)
      } else {
        setLotListing([])
        setLoading(false)
      }
    } catch (error) {
      setLotListing([])
      setLoading(false)
    }
  };

  async function reload() {
    const netInfoState = await internetStatusHandler();
    const created_by = await getValue(USER_ID);
    if (netInfoState?.isInternetReachable) {
      setLoading(true);
      props.homeActionAPI(name, page_no, created_by);
    } else {
      setLoading(false);
      const offline_data = await getValue(FARMERS_OFFLINE);
      const obj = JSON.parse(offline_data);
      setData(obj.reverse());
    }
  }
  

  function syncInfo() {
    let offline_farmer_data;
    let offline_goat_data;
    (async () => {
      offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
      offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
      let user_data = JSON.parse(offline_farmer_data);
      let goat_data = JSON.parse(offline_goat_data);
      console.log('farmer data >' + JSON.stringify(user_data));
      console.log('goat data >' + JSON.stringify(goat_data));
      if (user_data == null) {
        user_data = [];
      }
      if (goat_data == null) {
        goat_data = [];
      }

      let count = user_data.length + goat_data.length;
      setOfflinedata(count)
      props.navigation.setParams({
        offlinedata: count,
      });
    })();
  }
  function add_farmer_goat_data() {
    (async () => {
      let offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
      let offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
      let user_data = JSON.parse(offline_farmer_data);
      let goat_data = JSON.parse(offline_goat_data);

      console.log('user_data json: ' + JSON.stringify(user_data));
      console.log('goat_data json: ' + JSON.stringify(goat_data));
      if (netInfoSatus) {
        if (user_data.length > 0) {
          props.addfarmergoatAPI(user_data, {});
        }
        if (goat_data.length > 0) {
          goat_data.forEach(v => {
            props.addLotApi(
              v.farmer_id,
              v.agent_id,
              'village_id' in v ? v.village_id : '1',
              v.advance,
              v.total_amount,
              v.remaining_amount.toString(),
              v.animals[0].goat_type,
              v.animals,
            );
          });
        }
      } else {
        setLoading(false)
        alert(strings('errors.no_internet_connection'));
      }
    })();
  }

  function onChangeName(textValue) {
    setName(textValue)
    if (textValue == '') {
      let offline_data;
      (async () => {
        offline_data = await getValue(FARMERS_OFFLINE);
        let obj = JSON.parse(offline_data);
        this.setState({ data: obj });
        if (obj.length > 0) {
          setHasData(true)
        } else {
          setHasData(false)
        }
      })();
    } else {
      let offline_data;
      (async () => {
        offline_data = await getValue(FARMERS_OFFLINE);
        let obj = JSON.parse(offline_data);
        let data = obj.filter(
          x =>
            String(x.username).toLowerCase().includes(textValue.toLowerCase()) ||
            String(x.cnic).toLowerCase().includes(textValue.toLowerCase()) ||
            String(x.phone).toLowerCase().includes(textValue.toLowerCase()),
        );
        setData(data)
        if (data.length > 0) {
          setHasData(true)
        } else {
          setHasData(false)
        }
      })();
    }
  }
  function editFarmer(item, index) {
    props.navigation.navigate('AddFarmer1', { edit: true, farmer: item });
  }

  function deleteFarmer(item, index) {
    this.setState({ itemToDelete: { item, index } });
    setItemToDelete({ item, index })
    setAlertPresentDelete(true)
    console.log('Log ', index);
  }
  async function handleFarmerPresss(item, index) {
    const netInfoState = await internetStatusHandler()
    if (isExistingFarmerFlow) {
      props.navigation.navigate('TagView', {
        farmer: item,
        bulk: true,
        navigation: props.navigation
      });
    } else {
      if (netInfoState?.isInternetReachable) {
        props.navigation.navigate('FarmerDetail', {
          farmer: item,
          fromFarmer: true,
        });
      } else {
        const animalListingDB = JSON.parse(await getValue(ASYNC_KEYS.ANIMAL_LIST_FOR_DB_STORE));
        const bulkAnimalListingDB = JSON.parse(await getValue(ASYNC_KEYS.SAVE_BULK_LOT_DATA_FOR_DB));
        let singleMatched = [];
        let bulkMatched = [];
        if (animalListingDB) {
          singleMatched = animalListingDB.lots.filter(
            lot => lot.farmer_id == item.user_id || lot.farmer_offline_id == item.user_id
          );
          if (singleMatched.length > 0) {
            item.lot = item.lot || [];
            singleMatched.forEach(newLot => {
              const exists = item.lot.some(existingLot => existingLot.lot_offline_id === newLot.lot_offline_id);
              if (!exists) {
                item.lot.push(newLot);
              }
            });
          }
        }
      
        if (bulkAnimalListingDB) {          
          bulkMatched = bulkAnimalListingDB.lots.filter(
            lot => lot.farmer_id == item.user_id || lot.farmer_offline_id == item.user_id
          );
          if (bulkMatched.length > 0) {
            item.lot = item.lot || [];
            bulkMatched.forEach(newLot => {
              newLot.bulkOffline = true;
              const exists = item.lot.some(existingLot => existingLot.lot_offline_id === newLot.lot_offline_id);
              if (!exists) {
                item.lot.push(newLot);
              }
            });
          }
        }
        props.navigation.navigate('FarmerDetail', {
          farmer: item,
          fromFarmer: true,
          netStatusFailed: singleMatched.length > 0 || bulkMatched.length > 0
        });
      }
    }
  }

  const onFarmerTabPress = () => {
    setActive("farmer")
  };
  
  const onLotTabPress = async () => {
    setActive("lot")
    if (netInfoSatus) {
      getBulkListing()
    } else {
      const offlineAgentLotListingData = await getValue(ASYNC_KEYS.AGENT_LOT_LISTING);
      const parsedData = JSON.parse(offlineAgentLotListingData)
      setLotListing(parsedData)
    }
  };

  function bulkSearchHandler(name) {
    console.log('called', name);
    if (name == '') {
      setBulkSearch(false)
    } else {
      setBulkSearch(true)
      let list = [...lotListing];
      var data = list.filter(
        item =>
          String(item.farmer_name).toLowerCase().includes(name.toLowerCase()),
      );
      setBulkSearchedList(data)
    }
  }
  function addViews(item, index) {
    return (
      <View>
        <Text
          style={[
            {
              color: 'black',
              fontFamily: 'Roboto-Regular',
              fontSize: normalize(20),
              color: '#F76A38',
              fontWeight: 'bold',
              textAlign: 'left',
              textAlignVertical: 'bottom',
              marginBottom: 5,
            },
          ]}
        >
          {item.username.length > 20
            ? item.username.toString().slice(0, 17) + '...'
            : item.username}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            marginEnd: normalize(30),
          }}>
          <View>
            <ImageLoad
              style={checkoutStyle_.goatAvatar}
              source={{ uri: item.profile_image }}
            />
          </View>
          <View
            style={{
              flexDirection: 'column',
              marginStart: 10,
              flex: 1,
            }}>
            <View
              style={{ height: normalize(81), position: 'absolute', bottom: 0 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={require('../../assets/images/ic_phone_gray.png')}
                />
                <Text
                  style={{
                    marginStart: 10,
                    color: '#2699FB',
                    textDecorationLine: 'underline',
                    fontFamily: 'Roboto-Medium',
                    fontSize: normalize(14),
                  }}>
                  {item.phone}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  marginVertical: 10,
                  alignItems: 'center',
                }}>
                <Image
                  source={require('../../assets/images/ic_cnic_gray.png')}
                />
                <Text
                  style={{
                    marginStart: 10,
                    color: '#707070',
                    fontFamily: 'Roboto-Medium',
                    fontSize: normalize(14),
                  }}>
                  {item.cnic}
                </Text>
              </View>

              {item.remaining != null && item.remaining != '0' && (
                <View
                  style={[
                    {
                      justifyContent: 'center',
                      position: 'absolute',
                      bottom: 0,

                      padding: normalize(6),
                      paddingHorizontal: 12,
                      // marginTop: normalize(25),
                      borderRadius: normalize(17),
                      backgroundColor: '#FFD9D9',
                    },
                  ]}>
                  <Text style={HomeStyle_.gradientButtonText}>
                    {'Rs ' + item.remaining}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
  function addFarmer() {
    props.navigation.navigate('AddFarmer1', { show: true });
  }
  const FlatListItemSeparator = () => {
    return <View style={CommonStyle_.listDivider} />;
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={checkoutStyle_.container}>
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
        <CustomGenericAlert
          displayAlert={alertPresentDelete}
          displayAlertIcon={true}
          alertTitleText={'Alert Title from Props'}
          alertMessageText={strings('app.confirm_delete')}
          displayPositiveButton={true}
          positiveButtonText={strings('farmer_registration.yes_')}
          displayNegativeButton={true}
          negativeButtonText={strings('farmer_registration.no_')}
          onPressPositiveButton={onPressAlertPositiveDeleteButton}
          onPressNegativeButton={() => {
            setAlertPresentDelete(false)
          }}
        />
        <StatusBar
          backgroundColor="#E25A2A"
          barStyle="light-content"
          translucent={false}
        />
        {!isExistingFarmerFlow && (
          <View
            style={styles.agentTabViewContainer}>
              <TouchableOpacity
                onPress={onLotTabPress}
                style={styles.agentLotTabView(active)}>
                <Image
                  source={require('../../assets/images/bulk/bulkList.png')}
                  style={{
                    tintColor:
                      active == 'lot' ? '#F76A38' : '#B3B3B3',
                  }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onFarmerTabPress}
                style={styles.agentFarmerTabView(active)}>
                <Image
                  source={require('../../assets/images/bulk/farmer.png')}
                  style={{
                    tintColor:
                      active == 'farmer' ? '#F76A38' : '#B3B3B3',
                  }}
                />
              </TouchableOpacity>
          </View>
        )}

        {active == 'farmer' ? (
          <>
            <View style={[HomeStyle_.container, { marginTop: 20 }]}>
              <View
                style={[
                  checkoutStyle_.titleContainer,
                  {
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingBottom: 10,
                  },
                ]}>
                <Text style={[checkoutStyle_.checkoutTitle]}>
                  {strings('home.list_farmers')}
                </Text>
                {!isExistingFarmerFlow && (
                  <TouchableOpacity
                    style={{
                      alignSelf: 'center',
                    }}
                    onPress={addFarmer}>
                    <LinearGradient
                      colors={gradientOrange}
                      style={{
                        borderRadius: 6,
                      }}>
                      <View
                        style={{
                          marginStart: 12,
                          marginEnd: 12,
                          marginTop: 8,
                          marginBottom: 8,
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Image
                          resizeMode="contain"
                          style={{
                            width: normalize(12),
                            height: normalize(12),
                            marginStart: 6,
                            marginEnd: 6,
                          }}
                          source={require('../../assets/images/add_btn.png')}
                        />

                        <Image
                          resizeMode="contain"
                          style={{
                            width: normalize(15),
                            height: normalize(19),
                            alignSelf: 'center',
                            justifyContent: 'center',
                          }}
                          source={require('../../assets/images/ic_add_farmer_icon_white.png')}
                        />
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              </View>
              <View
                style={{
                  alignItems: 'flex-start',
                }}>
                <SearchInput_
                  label={''}
                  errMessage=""
                  autoCapitalize={'words'}
                  autoCorrect={true}
                  isValid={true}
                  onChangeText={text => onChangeName(text)}
                  onSubmitEditing={() => onChangeName(name)}
                  value={name}
                  maxLength={25}
                  placeholder={strings('home.search_placeholder')}
                />
              </View>
            </View>
            <View>
              {!hasData && (
                <Text style={[HomeStyle_.farmerTextNotFound]}>
                  {strings('errors.record_not_found')}
                </Text>
              )}
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={{ flexDirection: 'column', marginBottom: 10 }}>
                <FlatList
                  style={{ marginBottom: 3 }}
                  ItemSeparatorComponent={FlatListItemSeparator}
                  data={data}
                  showsHorizontalScrollIndicator={false}
                  horizontal={false}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={
                    ({ item, index }) => (
                      <View
                        style={{
                          flexDirection: 'column',
                          marginBottom: 15,
                        }}>
                        <TouchableOpacity
                          onPress={() => handleFarmerPresss(item, index)}>
                          {addViews(item, index)}
                        </TouchableOpacity>
                      </View>
                    )} />
              </View>
            </ScrollView>
          </>
        ) : (
          <DashBoardContainer
            hideShowModal={hideShowModal}
            lotListing={
              bulkSearch
                ? bulkSearchedList
                : lotListing
            }
            searchBulk={name => bulkSearchHandler(name)}
            bulkSearchedList={bulkSearchedList}
            isSearch={bulkSearch}
            navigation={props.navigation}
            netInfoSatus={netInfoSatus}
          />
        )}
      </View>
      {loading && <Loader_ />}
      <FarmerSelectionPopUp
        modalVisible={modalVisible}
        hideShowModal={hideShowModal}
        onNewKissanPress={onNewKissanPress}
        onExistingKissanPress={onExistingKissanPress}
      />
    </SafeAreaView>
  );
}
export default AgentHome