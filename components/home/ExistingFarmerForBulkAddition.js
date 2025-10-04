import React from 'react';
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
  Alert,
} from 'react-native';

import {APP_VERSION} from '../../utilities/config';
import {SearchInput_} from '../shared/index';
import {Loader_} from '../shared/index';
import {strings} from '../../locales/i18n';
import {HomeStyle_, checkoutStyle_, CommonStyle_} from '../../styles/index';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue, getValue, clearValues} from '../../utilities/storageWrapper';
import {
  NETWORK_STATE,
  FARMERS_OFFLINE,
  USER_ID,
  FARMER_ADDED_EVENT,
  OFFLINE_FARMERS_FOR_SYNC,
  OFFLINE_GOAT_FOR_SYNC,
  GET_LOT_LISTING_API,
} from '../../utilities/constants';
import ImageLoad from 'react-native-image-placeholder';
import LinearGradient from 'react-native-linear-gradient';

// import queueFactory from 'react-native-queue';
import {
  StackNavigator,
  NavigationActions,
  StackActions,
} from 'react-navigation';
import {gradientColors, gradientOrange} from '../../utilities/colors';
import {
  showAlertWithCallback,
  logoutUser,
} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import TopTab from '../common/TopTab';
import DashBoard from '../DashBoard/DashBoard';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import DashBoardContainer from '../../containers/DashBoardContainer';
import FarmerSelectionPopUp from '../common/FarmerSelectionPopUp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchGet} from '../../utilities/APIManager';
import { internetStatusHandler } from '../../utilities/Methods';

var offline_farmer_data = [];
var offline_goat_data = [];

var temp_offline_farmer_data = [];
var temp_offline_goat_data = [];
var user_count = 0;
var goat_count = 0;

export default class ExistingFarmerForBulkAddition extends React.Component {
  constructor(props) {
    super(props);
    this.pressed = false;

    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);
    this.onPressAlertPositiveDeleteButton =
      this.onPressAlertPositiveDeleteButton.bind(this);

    this.state = {
      name: '',
      data: [],
      page_no: 0,
      loading: true,
      hasData: true,
      offlinedata: 0,
      currentjob: 0,
      deletePressedFarmerId: -1,
      alertPresent: false,
      alertPresentDelete: false,
      itemToDelete: {},
      active: 'farmer',
      modalVisible: false,
      lotListing: [],
      bulkSearch: false,
      bulkSearchedList: [],
      isExistingFarmerFlow: true,
      bulkSearchName: '',
    };
  }
  hideShowModal = () => {
    this.setState({modalVisible: !this.state.modalVisible});
  };
  onNewKissanPress = () => {
    this.props.setNewFarmerBulk(true);
    this.addFarmer();
    this.hideShowModal();
  };
  onExistingKissanPress = () => {
    this.setState({active: 'farmer'});
    this.setState({isExistingFarmerFlow: true});
    this.hideShowModal();
  };
  static navigationOptions = ({navigation}) => {
    const {state} = navigation;
    return {
      headerTitle: (
        <Image
          resizeMode="contain"
          style={HomeStyle_.navTitleImage}
          source={require('../../assets/images/Uptrade_Logo_White.png')}
        />
      ),
      headerStyle: {backgroundColor: '#E25A2A'},
      headerTintColor: 'white',
      headerBackTitleStyle: {color: 'transparent'},

      headerLeft: (
        <View style={{flexDirection: 'row'}}>
          {state.params.offlinedata > 0 && (
            <TouchableOpacity
              style={{
                marginLeft: 10,
              }}
              onPress={() => state.params.handleNewSync()}>
              <Image
                style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
                resizeMode="contain"
                source={require('../../assets/images/ic_sync.png')}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[HomeStyle_.navCart]}
            disabled={
              !(
                state.params.cartCounter != undefined &&
                state.params.cartCounter != 0
              )
            }
            onPress={() => {
              state.params.handleCheckout();
            }}>
            <Image
              style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
              resizeMode="contain"
              source={require('../../assets/images/ic_cart.png')}
            />
            {state.params.cartCounter != undefined &&
              state.params.cartCounter != 0 && (
                <View style={checkoutStyle_.checkiutCounterContainer}>
                  <Text style={checkoutStyle_.checkoutCounter}>
                    {state.params.cartCounter}
                  </Text>
                </View>
              )}
          </TouchableOpacity>
        </View>
      ),
      headerRight: (
        <View
          style={{
            flexDirection: 'row-reverse',
            paddingLeft: 12,
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={HomeStyle_.navBtn}
            onPress={() => state.params.handleLogout()}>
            <Image
              style={[HomeStyle_.navImage, {marginRight: 0}]}
              resizeMode="contain"
              source={require('../../assets/images/ic_logout_icon_new.png')}
            />
          </TouchableOpacity>
        </View>
      ),
    };
  };

  nextItration(arrayIndex) {}
  clearLocalData() {
    (async () => {
      const networkState = await getValue(NETWORK_STATE);
      clearValues();
      setValue(NETWORK_STATE, networkState);
    })();
  }
  onPressAlertPositiveButton = () => {
    this.setState({alertPresent: false});
    logoutUser(this.props.navigation);
  };

  onPressAlertPositiveDeleteButton = () => {
    this.setState({alertPresentDelete: false});
    const item = this.state.itemToDelete;
    this.setState({loading: true});

    this.setState(
      {
        deletePressedFarmerId: item.index,
      },
      () => {
        this.props.deleteFarmerAAPI(item.item.user_id);
      },
    );
    // this.props.removeItem({ index: item.index, item: item.item });
  };

  uploadUsingQueue() {

    console.log('at 1');
    if (!this.pressed) {
      this.pressed = true;
      console.log('at 2');
      // const queue = await queueFactory()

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
        this.setState({currentjob: this.state.currentjob + 1});
        console.log('"example-job" has completed!' + this.state.currentjob);
        console.log('at 8');
        // if (this.state.currentjob == total)
        {
          console.log('at 9');
          this.add_farmer_goat_data();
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

  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }

  componentWillReceiveProps(nextProps) {
    console.log('next props ', nextProps.deleteFarmer);
    if (this.props.cart.cart != nextProps.cart.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data.error == 'Network Error') {
      this.setState({loading: false});
      alert(strings('errors.no_internet_connection'));
    }

    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onGetComplete(nextProps);
    }
    if (nextProps.deleteFarmers.data != this.props.deleteFarmers.data) {
      this.onDeleteFarmer(nextProps.deleteFarmers);
    }

    if (nextProps.addFarmergoat != this.props.addFarmergoat) {
      this.onGetDone(nextProps);
    }
  }

  onGetDone(props) {
    const {data, loading, error} = props.addFarmergoat;

    if (error == null && data != null) {
      if (data.status == '201') {
        this.setState({currentjob: 0});
        this.setState({offlinedata: 0});
        setValue(OFFLINE_FARMERS_FOR_SYNC, JSON.stringify([]));
        setValue(OFFLINE_GOAT_FOR_SYNC, JSON.stringify([]));
        alert(strings('tag_animal.savebulkdata'));
        this.reload();
        this.syncInfo();
      }
    }
  }

  onGetComplete(props) {
    const {data, loading, error} = props.data;
    this.setState({loading: false});
    if (data.status == 200) {
      this.setState({hasData: true});
      const array = data.data;

      setValue(FARMERS_OFFLINE, JSON.stringify(array));

      this.setState({data: array});
    } else {
      // alert(strings('errors.record_not_found'));
      this.setState({data: []});
      this.setState({hasData: false});
    }
  }

  onDeleteFarmer(props) {
    const {data, loading, error} = props;
    this.setState({loading: false});
    console.log('farmer list res >>>>>' + this.state.deletePressedFarmerId);
    if (data.status == 200) {
      // this.setState({ hasData: true })
      // const dataarray = data.data
      let famrmers = this.state.data;
      const result = famrmers.filter(
        (item, i) => i !== this.state.deletePressedFarmerId,
      );
      this.setState({data: result});
      console.log('farmer list res >>>>>' + JSON.stringify(result));

      setValue(FARMERS_OFFLINE, JSON.stringify(result));
    }
  }

  handleBackButton() {
    // console.log("back pressed")
    BackHandler.exitApp();
    return true;
  }

  getUserAgentID = async () => {
    this.setState({loading: true});
    console.log('GET USER AGENT IS CALLED');
    let key = await AsyncStorage.getItem('Agent_ID');
    this.getBulkListing(key.toString());
  };
  getBulkListing = async agent_id => {
    try {
      // setLoading(true);
      this.setState({loading: true});
      let response = await fetchGet(
        GET_LOT_LISTING_API + '?agent_id=' + agent_id,
      );
      if (response.status == 200) {
        // setLotList(response.data);
        this.setState({lotListing: response.data});
        this.setState({loading: false});
      } else {
        this.setState({lotListing: []});
        this.setState({loading: false});
      }
      console.log(response);
    } catch (error) {
      this.setState({lotListing: []});
      this.setState({loading: false});
    }
  };

  reload() {
    let  created_by;

    (async () => {
      created_by = await getValue(USER_ID);
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        this.setState({loading: true});
        this.props.homeActionAPI(
          this.state.name,
          this.state.page_no,
          created_by,
        );
      } else {
        this.setState({loading: false});
        offline_data = await getValue(FARMERS_OFFLINE);
        var obj = JSON.parse(offline_data);
        this.setState({data: obj});
      }
    })();
  }

  syncInfo() {
    var offline_farmer_data;
    var offline_goat_data;
    (async () => {
      offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
      offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
      var user_data = JSON.parse(offline_farmer_data);
      var goat_data = JSON.parse(offline_goat_data);
      console.log('farmer data >' + JSON.stringify(user_data));
      console.log('goat data >' + JSON.stringify(goat_data));
      if (user_data == null) {
        user_data = [];
      }
      if (goat_data == null) {
        goat_data = [];
      }

      var count = user_data.length + goat_data.length;
      this.setState({offlinedata: count});
      this.props.navigation.setParams({
        offlinedata: count,
      });
    })();
  }

  clearOffline(type, index) {
    console.log('at 15');
    (async () => {
      var offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
      var offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
      var user_data = JSON.parse(offline_farmer_data);
      var goat_data = JSON.parse(offline_goat_data);
      console.log('goat_data json: ' + JSON.stringify(goat_data));

      console.log('at 16');
      if (type == 'user') {
        console.log('at 17');
        var image = user_data[index].profile_image;
        var image_name = user_data[index].image_name;
      }
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        if (type == 'user') {
          if (image_name) {
            console.log('at 20');
            this.props.addImageAPI(type, 'file://data' + image, image_name);
          }
        } else {
          console.log('at 18');

          this.props.addBulkImagesAPI(goat_data[index]);
        }
      } else {
        this.setState({loading: false});
        alert(strings('errors.no_internet_connection'));
      }
    })();
  }

  add_farmer_goat_data() {
    console.log("🚀 ====>  add_farmer_goat_data ~ EXISTING FARMER called:",)
    (async () => {
      var offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
      var offline_goat_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
      var user_data = JSON.parse(offline_farmer_data);
      var goat_data = JSON.parse(offline_goat_data);

      console.log('user_data json: ' + JSON.stringify(user_data));
      console.log('goat_data json: ' + JSON.stringify(goat_data));
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        if (user_data.length > 0) {
          this.props.addfarmergoatAPI(user_data, {});
        }
        if (goat_data.length > 0) {
          goat_data.forEach(v => {
            this.props.addLotApi(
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
        this.setState({loading: false});
        alert(strings('errors.no_internet_connection'));
      }
    })();
  }

  performLotAction(asdsa) {}

  componentDidMount() {
    this.props.navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    this.props.navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => {
        this.setState({alertPresent: true});
      },
    });
    this.props.navigation.setParams({
      handleNewSync: () => this.uploadUsingQueue(),
    });
    this.listener = DeviceEventEmitter.addListener(FARMER_ADDED_EVENT, e =>
      this.reload(),
    );

    let  created_by;
    let offline_data;
    (async () => {
      created_by = await getValue(USER_ID);
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        this.setState({loading: true});
        this.props.homeActionAPI(
          this.state.name,
          this.state.page_no,
          created_by,
        );
      } else {
        this.setState({loading: false});
        offline_data = await getValue(FARMERS_OFFLINE);
        var obj = JSON.parse(offline_data);
        this.setState({data: obj});
      }
    })();
    this.syncInfo();
  }

  onChangeName(name) {
    this.setState({name: name});
    if (name == '') {
      var offline_data;
      (async () => {
        offline_data = await getValue(FARMERS_OFFLINE);
        var obj = JSON.parse(offline_data);
        this.setState({data: obj});
        if (obj.length > 0) {
          this.setState({hasData: true});
        } else {
          this.setState({hasData: false});
        }
      })();
    } else {
      var offline_data;
      (async () => {
        offline_data = await getValue(FARMERS_OFFLINE);
        var obj = JSON.parse(offline_data);
        var data = obj.filter(
          x =>
            String(x.username).toLowerCase().includes(name.toLowerCase()) ||
            String(x.cnic).toLowerCase().includes(name.toLowerCase()) ||
            String(x.phone).toLowerCase().includes(name.toLowerCase()),
        );
        this.setState({data: data});
        if (data.length > 0) {
          this.setState({hasData: true});
        } else {
          this.setState({hasData: false});
        }
      })();
    }
  }
  onSubmitEditing() {
    // let filtered_array = this.state.data.filter(item => item);
    // console.log('filtered array::', filtered_array);
  }
  editFarmer(item, index) {
    this.props.navigation.navigate('AddFarmer1', {edit: true, farmer: item});
  }

  deleteFarmer(item, index) {
    this.setState({itemToDelete: {item, index}});
    this.setState({alertPresentDelete: true});
    console.log('Log ', index);
  }
  listPressed(item, index) {
    console.log('item' + JSON.stringify(item));
    if (this.state.isExistingFarmerFlow) {
      this.props.navigation.navigate('TagView', {
        farmer: item,
        bulk: true,
      });
    } else {
      this.props.navigation.navigate('FarmerDetail', {farmer: item});
    }
  }

  onFarmerTabPress = () => {
    this.setState({active: 'farmer'});
  };
  onLotTabPress = () => {
    this.setState({active: 'lot'});
    if (this.state.lotListing.length == 0) this.getUserAgentID();
    // this.getUserAgentID();
  };

  bulkSearch(name) {
    console.log('called', name);
    if (name == '') {
      this.setState({bulkSearch: false});
      // this.setState({bulkSearchName, name});
    } else {
      this.setState({bulkSearch: true});
      // this.setState({bulkSearchName, name});

      let list = [...this.state.lotListing];
      var data = list.filter(
        item =>
          String(item.farmer_name).toLowerCase().includes(name.toLowerCase()),
        // String(x.cnic).toLowerCase().includes(name.toLowerCase()) ||
        // String(x.phone).toLowerCase().includes(name.toLowerCase()),
      );
      this.setState({bulkSearchedList: data});
    }
  }
  addViews(item, index) {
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
          // numberOfLines={1}
          // ellipsizeMode="tail"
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
              source={{uri: item.profile_image}}
            />
          </View>
          <View
            style={{
              flexDirection: 'column',
              marginStart: 10,
              flex: 1,
            }}>
            <View
              style={{height: normalize(81), position: 'absolute', bottom: 0}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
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
  addFarmer() {
    this.props.navigation.navigate('AddFarmer1', {show: true});
  }
  FlatListItemSeparator = () => {
    return <View style={CommonStyle_.listDivider} />;
  };
  render() {
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
        <View style={checkoutStyle_.container}>
          <CustomLogoutAlert
            displayAlert={this.state.alertPresent}
            displayAlertIcon={true}
            alertTitleText={'Alert Title from Props'}
            alertMessageText={strings('app.logout_txt')}
            displayPositiveButton={true}
            positiveButtonText={strings('farmer_registration.yes_')}
            displayNegativeButton={true}
            negativeButtonText={strings('farmer_registration.no_')}
            onPressPositiveButton={this.onPressAlertPositiveButton}
            onPressNegativeButton={() => {
              this.setState({alertPresent: false});
            }}
          />
          <CustomGenericAlert
            displayAlert={this.state.alertPresentDelete}
            displayAlertIcon={true}
            alertTitleText={'Alert Title from Props'}
            alertMessageText={strings('app.confirm_delete')}
            displayPositiveButton={true}
            positiveButtonText={strings('farmer_registration.yes_')}
            displayNegativeButton={true}
            negativeButtonText={strings('farmer_registration.no_')}
            onPressPositiveButton={this.onPressAlertPositiveDeleteButton}
            onPressNegativeButton={() => {
              this.setState({alertPresentDelete: false});
            }}
          />
          <StatusBar
            backgroundColor="#E25A2A"
            barStyle="light-content"
            translucent={false}
          />
          {!this.state.isExistingFarmerFlow && (
            <View
              style={{
                shadowColor: '##0000001A',
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.5,
                shadowRadius: 2,
                elevation: 10, // changed to a greater value
                flexDirection: 'row',
                borderRadius: 2,
                borderColor: '#E0E0E0',
                borderWidth: 1.5,
                height: heightPercentageToDP(6),
                width: widthPercentageToDP(100),
                alignSelf: 'center',
                alignItems: 'center',
                zIndex: 99, // added zIndex
                backgroundColor: 'white', // added a background color
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <TouchableOpacity
                  onPress={this.onLotTabPress}
                  style={{
                    width: widthPercentageToDP(50),
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      this.state.active == 'lot' ? '#FDE1D7' : 'white',
                    height: heightPercentageToDP(6),
                  }}>
                  <Image
                    source={require('../../assets/images/bulk/bulkList.png')}
                    style={{
                      tintColor:
                        this.state.active == 'lot' ? '#F76A38' : '#B3B3B3',
                    }}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={this.onFarmerTabPress}
                  style={{
                    width: widthPercentageToDP(50),
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: heightPercentageToDP(6),
                    backgroundColor:
                      this.state.active == 'farmer' ? '#FDE1D7' : 'white',
                  }}>
                  <Image
                    source={require('../../assets/images/bulk/farmer.png')}
                    style={{
                      tintColor:
                        this.state.active == 'farmer' ? '#F76A38' : '#B3B3B3',
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {this.state.active == 'farmer' ? (
            <>
              <View style={[HomeStyle_.container, {marginTop: 20}]}>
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
                  {!this.state.isExistingFarmerFlow && (
                    <TouchableOpacity
                      style={{
                        alignSelf: 'center',
                      }}
                      onPress={() => this.addFarmer()}>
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

                          {/* <Text style={{
                      color: 'white',
                      textAlign: 'center',
                      fontSize: 17,
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {strings('home.new_farmer')}
                    </Text> */}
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
                    //keyboardType='email-address'
                    onChangeText={name => this.onChangeName(name)}
                    onSubmitEditing={() => this.onChangeName(this.state.name)}
                    value={this.state.name}
                    maxLength={25}
                    placeholder={strings('home.search_placeholder')}
                  />
                </View>
              </View>
              <View>
                {!this.state.hasData && (
                  <Text style={[HomeStyle_.farmerTextNotFound]}>
                    {strings('errors.record_not_found')}
                  </Text>
                )}
              </View>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{flexDirection: 'column', marginBottom: 10}}>
                  <FlatList
                    style={{marginBottom: 3}}
                    ItemSeparatorComponent={this.FlatListItemSeparator}
                    data={this.state.data}
                    showsHorizontalScrollIndicator={false}
                    horizontal={false}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={
                      ({item, index}) => (
                        <View
                          style={{
                            flexDirection: 'column',
                            marginBottom: 15,
                          }}>
                          <TouchableOpacity
                            onPress={() => this.listPressed(item, index)}>
                            {this.addViews(item, index)}
                          </TouchableOpacity>
                        </View>
                      )
                    }></FlatList>
                </View>
              </ScrollView>
            </>
          ) : (
            <DashBoardContainer
              hideShowModal={this.hideShowModal}
              lotListing={
                this.state.bulkSearch
                  ? this.state.bulkSearchedList
                  : this.state.lotListing
              }
              searchBulk={name => this.bulkSearch(name)}
              bulkSearchedList={this.state.bulkSearchedList}
              isSearch={this.state.bulkSearch}
              // bulkSearchName={this.state.bulkSearchName}
            />
            // </View>
          )}
        </View>
        {this.state.loading && <Loader_ />}
        <FarmerSelectionPopUp
          modalVisible={this.state.modalVisible}
          hideShowModal={this.hideShowModal}
          onNewKissanPress={this.onNewKissanPress}
          onExistingKissanPress={this.onExistingKissanPress}
        />
      </SafeAreaView>
    );
  }
}
