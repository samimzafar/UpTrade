import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Dimensions,
  Platform,
  Image,
  DeviceEventEmitter,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {Component} from 'react';
import CustomHeader from '../../shared/CustomHeader';
import {normalize} from '../../helpers/NormalizeSize';
import {strings, isRTL} from '../../locales/i18n';

import {Button_} from '../shared/index';
import {useHeaderHeight} from '@react-navigation/elements';

import {
  tagAnimal_,
  farmerPreivewStyle_,
  checkoutStyle_,
} from '../../styles/index';
import {AddFarmerStyle2_} from '../../styles/index';
import {HomeStyle_} from '../../styles/index';
import ImageLoad from 'react-native-image-placeholder';
import {Loader_} from '../shared/index';
import {setValue, getValue} from '../../utilities/storageWrapper';
import {
  NETWORK_STATE,
  USER_ID,
  FARMER_ADDED_EVENT,
  OFFLINE_GOAT_FOR_SYNC,
  OFFLINE_FARMERS_FOR_SYNC,
  FARMERS_OFFLINE,
  ASYNC_KEYS,
} from '../../../app/utilities/constants';
import {saveImageTo} from '../../utilities/imageStoring';
import {CommonStyle_} from '../../styles';
const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + Platform.OS == 'ios' ? 140 : 120);
import RNFS from 'react-native-fs';
import {
  health_tick,
  health_cross,
  health_nutral,
  healthIcon,
} from './../../utilities/images';
import {gradientColors} from '../../utilities/colors';
import animalPreviewStyle from '../../styles/animalPreviewStyle';
import LinearGradient from 'react-native-linear-gradient';
import {logoutUser} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import { addFarmerForDBStore, generateRandomId, internetStatusHandler } from '../../utilities/Methods';

// import firebase from 'react-native-firebase';
// let Analytics = firebase.analytics();

export default class FarmerPreview extends Component {
  constructor(props) {
    super(props);
    this.pressed = false;
    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);
    this.onPressAlertPositiveDeleteButton =
      this.onPressAlertPositiveDeleteButton.bind(this);
    this.state = {
      loading: false,
      name: '',
      cnic: '',
      phone: '',
      family_members: '',
      address: '',
      profile_image: '',
      created_by: '',
      bisp: '',
      goat: '',
      sheep: '',
      cow: '',
      buffalo: '',
      created_by: '',
      selectedVillageID: '',
      selectedVillage: '',
      isEditFlow: false,
      farmerData: null,
      alertPresent: false,
      alertPresentDelete: false,
      textToShow: '',
      isAllowBack: false,
      showNegativeBtn: true,
    };
  }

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
        <TouchableOpacity
          style={HomeStyle_.navCart}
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

  onPressAlertPositiveButton = () => {
    this.setState({alertPresent: false});
    logoutUser(this.props.navigation);
  };
  onPressAlertPositiveDeleteButton = () => {
    this.setState({alertPresentDelete: false});

    if (this.state.isAllowBack) {
      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
    }
  };

  componentDidMount() {
    const {navigation} = this.props;

    this.props.navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    this.props.navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),

      // navigate("AddFarmer3", { show: true })
    });

    this.setState({
      name: this.props.route.params.name,
      cnic: this.props.route.params.cnic,
      phone: this.props.route.params.phone,
      familyIncome: this.props.route.params.familyIncome,
      address: this.props.route.params.address,
      bisp: this.props.route.params.bisp,
      profile_image: this.props.route.params.profile_image,
      selectedVillageID: this.props.route.params.selectedVillageID,
      selectedVillage: this.props.route.params.selectedVillage,
      allData: this.props.route.params.allData,
      created_by: this.props.route.params.created_by,
    });
    if (this.props.route.params.edit == true) {
      const farmer = this.props.route.params.farmer;
      // this.setFarmerData(farmer);
      this.setState({isEditFlow: true});
      this.setState({farmerData: farmer});
      console.log('farmer data ', farmer);
    }

    this.forceUpdate();

    var image;
    if (this.props.route.params.bisp == 'true') {
      image = health_tick;
    } else {
      image = health_cross;
    }

    var data = [
      {
        name: strings('farmer_registration.cnic_title'),
        icon: require('../../assets/images/farmer/farmer_cnic.png'),
        value: this.props.route.params.cnic,
        showImage: false,
      },
      {
        name: strings('farmer_registration.phone_title'),
        icon: require('../../assets/images/farmer/farmer_phone.png'),
        value: this.props.route.params.phone,
        showImage: false,
      },
      {
        name: strings('farmer_registration.family_members_title'),
        icon: require('../../assets/images/farmer/farmer_income.png'),
        value: this.props.route.params.familyIncome,
        showImage: false,
      },
      {
        name: strings('farmer_registration.bis_title'),
        icon: require('../../assets/images/farmer/farmer_bisp.png'),
        value:
          this.props.route.params.bisp == 'true'
            ? strings('farmer_registration.yes_')
            : strings('farmer_registration.no_'),
        showImage: true,
        path: image,
      },
      {
        name: strings('farmer_registration.vilage_title'),
        icon: require('../../assets/images/farmer/farmer_village.png'),
        value: this.props.route.params.selectedVillage,
        showImage: false,
      },
      {
        name: strings('farmer_registration.house_address'),
        icon: require('../../assets/images/farmer/farmer_address.png'),
        value: this.props.route.params.address,
        showImage: false,
      },
    ];

    this.setState({data: data});
  }

  performApi() {
    if (!this.pressed) {
      this.pressed = true;
      this.setState({loading: true});
      let offline_data;
      (async () => {
        const profileImage=this.state.profile_image
        const netInfoState = await internetStatusHandler()
        if(netInfoState?.isInternetReachable){
          this.props.addFarmerAPI(
            this.state.name,
            this.state.cnic,
            this.state.phone,
            this.state.familyIncome,
            this.state.address,
            this.state.profile_image,
            this.state.allData,
            this.state.created_by,
            this.state.bisp,
            this.state.selectedVillageID,
            this.state.farmerData != null
              ? this.state.farmerData.user_id
              : null,
          );
        } else {
          const userId=generateRandomId()
          offline_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
          var obj = JSON.parse(offline_data);
          var farmeroffdata = await getValue(FARMERS_OFFLINE);
          var farmeroff = JSON.parse(farmeroffdata);

          if (obj == null) {
            obj = [];
          }

          const timestamp = Date.now();
          var destPath = RNFS.DocumentDirectoryPath + '/' + timestamp + '.png';

          saveImageTo(timestamp, this.state.profile_image.uri, destPath);
          this.setState({profile_image: destPath});
          let {
            name,
            cnic,
            phone,
            familyIncome,
            address,
            profile_image,
            allData,
            created_by,
            bisp,
            selectedVillageID,
            selectedVillage,
          } = this.state;
          if (cnic) {
            cnic = cnic;
          } else {
            cnic = '';
          }
          if (phone) {
            phone = phone;
          } else {
            phone = '';
          }

          var parsed = JSON.parse(allData);

          var goat = parsed['goat'];
          var male_goat = goat['male'];
          var female_goat = goat['female'];

          var goat_data = [
            {count: male_goat['without_teeth']},
            {count: male_goat['two_teeth']},
            {count: male_goat['four_teeth']},
            {count: male_goat['six_teeth']},
          ];
          var female_goat_data = [
            {count: female_goat['without_teeth']},
            {count: female_goat['two_teeth']},
            {count: female_goat['four_teeth']},
            {count: female_goat['six_teeth']},
          ];

          var sheep = parsed['sheep'];
          var male_sheep = sheep['male'];
          var female_sheep = sheep['female'];

          var sheep_data = [
            {count: male_sheep['without_teeth']},
            {count: male_sheep['two_teeth']},
            {count: male_sheep['four_teeth']},
            {count: male_sheep['six_teeth']},
          ];
          var female_sheep_data = [
            {count: female_sheep['without_teeth']},
            {count: female_sheep['two_teeth']},
            {count: female_sheep['four_teeth']},
            {count: female_sheep['six_teeth']},
          ];

          var cow = parsed['cow'];
          var male_cow = cow['male'];
          var female_cow = cow['female'];

          var cow_data = [
            {count: male_cow['without_teeth']},
            {count: male_cow['two_teeth']},
            {count: male_cow['four_teeth']},
            {count: male_cow['six_teeth']},
          ];
          var female_cow_data = [
            {count: female_cow['without_teeth']},
            {count: female_cow['two_teeth']},
            {count: female_cow['four_teeth']},
            {count: female_cow['six_teeth']},
          ];

          var buffalo = parsed['buffalo'];
          var buffalo_male = buffalo['male'];
          var buffalo_female = buffalo['female'];

          var buffalo_data = [
            {count: buffalo_male['without_teeth']},
            {count: buffalo_male['two_teeth']},
            {count: buffalo_male['four_teeth']},
            {count: buffalo_male['six_teeth']},
          ];
          var female_buffalo_data = [
            {count: buffalo_female['without_teeth']},
            {count: buffalo_female['two_teeth']},
            {count: buffalo_female['four_teeth']},
            {count: buffalo_female['six_teeth']},
          ];
          var data = {
            name: name,
            cnic: cnic,
            user_id:userId,
            phone: phone,
            familyIncome: familyIncome,
            address: address,
            profile_image: profile_image,
            goat: goat_data,
            female_goat: female_goat_data,
            sheep: sheep_data,
            female_sheep: female_sheep_data,
            cow: cow_data,
            female_cow: female_cow_data,
            buffalo: buffalo_data,
            female_buffalo: female_buffalo_data,
            created_by: created_by,
            bisp: bisp,
            timestamp: timestamp,
            image_name: timestamp + '.png',
            selectedVillage: selectedVillageID,
            // offline_id:generateRandomId()
          };

          var totalGoats = Number(
            male_goat['without_teeth'] +
              male_goat['two_teeth'] +
              male_goat['four_teeth'] +
              male_goat['six_teeth'] +
              female_goat['without_teeth'] +
              female_goat['two_teeth'] +
              female_goat['four_teeth'] +
              female_goat['six_teeth'],
          );

          var totalCows = Number(
            male_cow['without_teeth'] +
              male_cow['two_teeth'] +
              male_cow['four_teeth'] +
              male_cow['six_teeth'] +
              female_cow['without_teeth'] +
              female_cow['two_teeth'] +
              female_cow['four_teeth'] +
              female_cow['six_teeth'],
          );

          var totalSheeps = Number(
            male_sheep['without_teeth'] +
              male_sheep['two_teeth'] +
              male_sheep['four_teeth'] +
              male_sheep['six_teeth'] +
              female_sheep['without_teeth'] +
              female_sheep['two_teeth'] +
              female_sheep['four_teeth'] +
              female_sheep['six_teeth'],
          );

          var totalBuffalos = Number(
            buffalo_male['without_teeth'] +
              buffalo_male['two_teeth'] +
              buffalo_male['four_teeth'] +
              buffalo_male['six_teeth'] +
              buffalo_female['without_teeth'] +
              buffalo_female['two_teeth'] +
              buffalo_female['four_teeth'] +
              buffalo_female['six_teeth'],
          );
          var dataForOfflineMode = {
            //for showing this item while being offline
            // user_id: timestamp,
            user_id: userId,
            username: name,
            profile_image: this.state.isEditFlow
              ? profile_image
              : 'file://data' + profile_image,
            address: address,
            allData: allData,
            cnic: cnic,
            phone: phone,
            family_members: familyIncome,
            bisp: bisp,
            na_id: selectedVillage,
            selectedVillage: selectedVillageID,
            remainig_cow: totalCows,
            remainig_goat: totalGoats,
            remainig_sheep: totalSheeps,
            remainig_buffalo: totalBuffalos,
          };
          obj.push(data);
          farmeroff.push(dataForOfflineMode);
          setValue(OFFLINE_FARMERS_FOR_SYNC, JSON.stringify(obj));
          setValue(FARMERS_OFFLINE, JSON.stringify(farmeroff));
          let offlineFarmerData = {
            name:name,
            cnic: cnic,
            phone: phone,
            familyIncome: familyIncome,
            address: address,
            profile_image: profileImage,
            created_by: created_by,
            bisp: bisp,
            selectedVillage: selectedVillageID,
            // offline_id: generateRandomId(),
            // user_id: userId,
            offline_id:userId,
            allData: allData
          }
          await addFarmerForDBStore(offlineFarmerData)
          this.setState({loading: false});
          if (this.props.bulkFromNewFarmer == true) {
            DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});
            this.setState({
              loading: false,
              textToShow: strings('tag_animal.savedoffline'),
            });
            setTimeout(() => {
              this.props.navigation.navigate('TagView', {
                farmer: null,
                bulk: true,
                offlineFarmerData:offlineFarmerData
              });
            }, 200);
          }else{
            DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});
            this.setState({
              textToShow: strings('tag_animal.savedoffline'),
              alertPresentDelete: true,
              isAllowBack: true,
              showNegativeBtn: false,
            });
          }
        }
      })();
    }
  }

  componentWillReceiveProps(nextProps) {
    console.log('reciev', nextProps);
    if (this.props.cart.cart != nextProps.cart.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onAddApiComplete(nextProps);
    }
  }
  onAddApiComplete = async props => {
    const {data, loading, error} = props.data;
    console.log('yesssss');
    //newFarmer
    if (data.status == 201) {
      DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});
      if (this.props.bulkFromNewFarmer == true) {
        setTimeout(() => {
          this.setState({loading: false});
          this.props.navigation.navigate('TagView', {
            farmer: null,
            bulk: true,
          });
        }, 2000);
      } else {
        this.setState({loading: false});
        this.setState({
          textToShow: strings('farmer_registration.farmer_added_successfully'),
          alertPresentDelete: true,
          isAllowBack: true,
          showNegativeBtn: false,
        });
      }
    } else if (data.status == 400) {
      this.setState({
        textToShow: strings('errors.user_already_exists'),
        alertPresentDelete: true,
        isAllowBack: false,
        showNegativeBtn: false,
      });
      this.setState({loading: false});

      // alert(strings('errors.user_already_exists'))
    } else {
      //alert(strings('errors.login_error'));
      alert(data.message);
      this.setState({loading: false});
    }
  };
  FlatListItemSeparator = () => {
    return <View style={farmerPreivewStyle_.listDivider} />;
  };
  addViews(item, indx) {
    return (
      <View style={[farmerPreivewStyle_.flatListView]}>
        <View style={{flex: 1}}>
          <Image source={item.icon} />
        </View>
        <View
          style={{
            flex: 3.5,
            flexDirection: 'column',
            justifyContent: 'center',
          }}>
          <Text
            style={[
              farmerPreivewStyle_.listItemName,
              {
                textAlign: 'justify',
                fontWeight: '500',
              },
            ]}>
            {item.name}{' '}
          </Text>
          <Text
            style={[
              farmerPreivewStyle_.listItemName,
              {textAlign: 'justify', color: '#E25A2A', marginTop: 4},
            ]}>
            {item.value}
          </Text>
        </View>
      </View>
    );
  }
  render() {
    return (
      <View style={farmerPreivewStyle_.container}>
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
          alertMessageText={this.state.textToShow}
          displayPositiveButton={true}
          positiveButtonText={strings('farmer_registration.yes_')}
          displayNegativeButton={true}
          negativeButtonText={strings('farmer_registration.no_')}
          onPressPositiveButton={this.onPressAlertPositiveDeleteButton}
          showNegativeBtn={this.state.showNegativeBtn}
          onPressNegativeButton={() => {
            this.setState({alertPresentDelete: false});
          }}
        />
        <View style={farmerPreivewStyle_.titleContainer}>
          <Text style={farmerPreivewStyle_.checkoutTitle}>
            {strings('farmer_registration.title')}
          </Text>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            marginBottom: normalize(12),
          }}>
          <View style={{flexDirection: 'column'}}>
            <View style={farmerPreivewStyle_.profileImageView}>
              <ImageLoad
                style={farmerPreivewStyle_.avatar}
                source={
                  this.state.isEditFlow &&
                  typeof this.state.profile_image == 'string' &&
                  this.state.profile_image.includes('http')
                    ? {isStatic: true, uri: this.state.profile_image}
                    : {isStatic: true, uri: this.state.profile_image.uri}
                }
              />
              <Text style={[farmerPreivewStyle_.farmerNameText]}>
                {this.state.name}
              </Text>
            </View>
            <FlatList
              data={this.state.data}
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={this.FlatListItemSeparator}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View
                  style={{
                    flexDirection: 'column',
                    marginBottom: 5,
                    marginTop: 5,
                  }}>
                  {this.addViews(item, index)}
                </View>
              )}></FlatList>
            <View style={{flexDirection: 'column'}}>
              <TouchableOpacity
                style={farmerPreivewStyle_.remainingAmountContainer}
                onPress={() => this.performApi()}>
                <LinearGradient
                  colors={gradientColors}
                  style={{
                    borderRadius: 6,
                  }}>
                  <View
                    style={{
                      paddingTop: 9,
                      paddingBottom: 9,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{
                        width: normalize(40),
                        height: normalize(30),
                        justifyContent: 'center',
                        transform: [{rotate: '180deg'}],
                      }}
                      resizeMode="contain"
                      source={require('../../assets/images/Backward_arrow.png')}
                    />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        {this.state.loading && <Loader_ />}
      </View>
    );
  }

  _renderTitleIndicator() {
    return <PagerTitleIndicator titles={['one', 'two', 'three']} />;
  }

  _renderDotIndicator() {
    return (
      <PagerDotIndicator
        style={{bottom: null, top: 5}}
        pageCount={11}
        dotStyle={{height: 20, width: 20, borderRadius: 10, margin: 5}}
        selectedDotStyle={{
          height: 20,
          width: 20,
          borderRadius: 10,
          backgroundColor: '#2699FB',
          margin: 5,
        }}
      />
    );
  }
}
