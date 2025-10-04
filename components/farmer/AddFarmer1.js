import React from 'react';
import {CommonActions, StackActions} from '@react-navigation/native';
import {
  I18nManager,
  Keyboard,
  Dimensions,
  View,
  Button,
  Switch,
  StatusBar,
  Text,
  StyleSheet,
  TouchableHighlight,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {
  AddFarmerStyle_,
  CommonStyle_,
  HomeStyle_,
  checkoutStyle_,
} from '../../styles/index';
import {strings, isRTL} from '../../locales/i18n';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
  ASYNC_KEYS,
} from '../../utilities/constants';
import {getValue} from '../../utilities/storageWrapper';
import CustomHeader from '../../shared/CustomHeader';
import {CustomStylesheet} from '../../styles/index';
// import ImagePicker from 'react-native-image-picker';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Picker} from '@react-native-picker/picker';

import {TextField_} from '../../components/shared/index';
import {DropDown_} from '../../components/shared/index';
import {
  isEmailValid,
  isValidUsername,
  isValidCnic,
  isValidIncome,
  isPasswordStrong,
  isEmpty,
  isNetworkReachable,
  isNetworkConnected,
} from '../../helpers/validations';
import {Button_} from '../../components/shared/index';
import {NETWORK_STATE, OFFLINE_NA_LIST} from '../../../app/utilities/constants';
import {Loader_} from '../shared/index';
import {tagAnimal_} from '../../styles/index';
import Globals from '../../utilities/globals';

import {
  health_tick,
  health_cross,
  health_nutral,
  healthIcon,
} from './../../utilities/images';
import checkoutStyle from '../../styles/checkoutStyle';
import {logoutUser} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import ImagePickerModal from '../Modal/ImagePickerModal';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import globals from '../../utilities/globals';
import { internetStatusHandler } from '../../utilities/Methods';

const {width, height} = Dimensions.get('window');
let deviceWidth = width - 100;

// let nameRef = null;
// let cnicRef = null;
export default class AddFarmer1 extends React.Component {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
    this.onChange = this.onChange.bind(this);
    this.selectPhotoTapped = this.selectPhotoTapped.bind(this);
    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);

    this.nameRef = React.createRef();
    this.cnicRef = React.createRef();
    this.phoneRef = React.createRef();
    this.familyIncomeRef = React.createRef();
    this.adressRef = React.createRef();

    this.state = {
      loading: false,
      name: '',
      cnic: '',
      phone: '',
      familyIncome: '',
      address: this.props?.route?.params?.address
        ? this.props?.route?.params?.address
        : '',
      avatarSource: null,
      bisp: false,
      enableBtn: false,
      isNameValid: true,
      isCnicValid: true,
      isPhoneValid: true,
      isFamilyIncomeValid: true,
      isAddressValid: true,
      isAvatarSourceValid: true,
      isNaValid: true,

      nameErrorMsg: '',
      cnicErrorMsg: '',
      phoneErrorMsg: '',
      familyincomeErrorMsg: '',
      addressErrorMsg: '',
      avatarSourceErrorMsg: '',
      naErrorMsg: '',

      isNameError: false,
      isCnicError: false,
      isPhoneNoError: false,
      isFamilyIncomeError: false,
      isAddressError: false,

      // selectedVillageID: '', naoption
      // selectedVillage: '',navalue
      selectedVillage: '',
      selectedVillageID: '',
      dataSource: [],
      pickerSelectedOption: '',
      isEditFlow: false,
      farmerData: '',
      alertPresent: false,
      nameFocus: true,
      cnicFocus: false,
      fromCamera: false,
      fundingOptions: [
        {label: strings('farmer_registration.select_option'), value: 'No'},
        {label: strings('farmer_registration.bisp_'), value: 'BISP'},
        {
          label: strings('farmer_registration.govt_funding'),
          value: 'Govt Funding',
        },
        {
          label: strings('farmer_registration.ehsas_program'),
          value: 'Ehsas Program',
        },
        {
          label: strings('farmer_registration.health_program'),
          value: 'Health Program',
        },
      ],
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
  componentDidMount() {
    const {navigation} = this.props;
    this.nameRef.current.focus();

    navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),
    });
    (async () => {
      const user_id = await getValue(USER_ID);
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        this.props.farmerNaListAPI(user_id);
      } else {
        (async () => {
         const asyncVillageList= JSON.parse(await getValue(ASYNC_KEYS.VILLAGES_LIST))
          var offline_na_list = await getValue(OFFLINE_NA_LIST);
          var offline_na_list_data = JSON.parse(offline_na_list);
          this.setState({dataSource: asyncVillageList});
          this.forceUpdate();
        })();
      }
    })();
    console.log('props', this.props);
    if (this.props?.route?.params?.edit === true) {
      const farmer = this.props?.route?.params?.farmer;
      this.setFarmerData(this.props?.route?.params?.farmer);
      this.setState({isEditFlow: true});
      this.setState({farmerData: farmer});
    }
  }

  setFarmerData(farmer) {
    Object.keys(farmer).forEach(function (key) {
      if (farmer[key] != '0') {
        console.log('valss -> ' + key);
      }
    });
    console.log('farmer profile iamge ', farmer?.profile_image);
    this.setState(
      {
        name: farmer?.username,
        cnic: farmer?.cnic,
        phone: farmer?.phone,
        familyIncome: farmer?.family_members,
        address: farmer?.address,
        avatarSource: farmer?.profile_image,
        bisp: farmer?.bisp,
        selectedVillageID: farmer?.village_id,
      },
      () => {
        this.onChangeName(farmer?.username);
      },
    );
    // this.setState({phone : farmer.phone});
    // this.setState({familyIncome : farmer.family_members});
  }
  onChangeName(name) {
    if (name.length == 0) this.setState({isNameError: true});

    if (this.state.name.length == 0 && /[a-zA-Z]/.test(name) || /[\u0600-\u06FF]+/.test(name)
    ) {
      this.setState({isNameError: false});
      this.setState({name: name});

      if (name.length >=3) {
        this.setState({isNameValid: true});
      }
      if (
        name.length >= 3 &&
        this.state.familyIncome.length > 2 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidIncome(this.state.familyIncome) &&
        isValidUsername(name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
      console.log('enableBtn ' + this.state.enableBtn);
      console.log('length ' + name.length);
      console.log('familyIncome ' + this.state.familyIncome.length);
      console.log('address ' + this.state.address.length);
      console.log('selectedVillage ' + this.state.selectedVillage);
      console.log('isValidIncome ' + isValidIncome(this.state.familyIncome));
      console.log(
        'isValidUsername ' + isValidUsername(this.state.selectedVillage),
      );
    } else if (this.state.name.length > 0) {
      this.setState({name: name});

      if (name.length >= 3) {
        this.setState({isNameValid: true});
      }
      if (
        name.length >= 3 &&
        this.state.familyIncome.length > 2 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidIncome(this.state.familyIncome) &&
        isValidUsername(name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
      console.log('enableBtn ' + this.state.enableBtn);
      console.log('length ' + name.length);
      console.log('familyIncome ' + this.state.familyIncome.length);
      console.log('address ' + this.state.address.length);
      console.log('selectedVillage ' + this.state.selectedVillage);
      console.log('isValidIncome ' + isValidIncome(this.state.familyIncome));
      console.log(
        'isValidUsername ' + isValidUsername(this.state.selectedVillage),
      );
    }
  }
  onChangeCnic(cnic) {
    if (this.state.cnic.length == 13 && cnic.length < 13) {
      this.setState({isCnicError: true});
    }
    this.setState({cnic: cnic});

    if (cnic.length == 13) {
      this.setState({isCnicValid: true});
      this.setState({isCnicError: false});
    }
    if (
      this.state.name.length > 3 &&
      cnic.length == 13 &&
      this.state.familyIncome.length > 2 &&
      this.state.selectedVillageID > 0 &&
      this.state.address.length > 0 &&
      isValidCnic(cnic) &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onChangePhone(phone) {
    if (this.state.phone.length == 11 && phone.length < 11) {
      this.setState({isPhoneNoError: true});
    }
    if (this.state.phone.length == 0 && phone == '0') {
      this.setState({phone: phone});
      if (phone.length == 11) {
        this.setState({isPhoneValid: true});
        this.setState({isPhoneNoError: false});
      }
      if (
        this.state.name.length > 3 &&
        phone.length == 11 &&
        this.state.familyIncome.length > 2 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidCnic(phone) &&
        isValidIncome(this.state.familyIncome) &&
        isValidUsername(this.state.name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
    } else if (this.state.phone.length == 1 && phone == '03') {
      this.setState({phone: phone});
      if (phone.length == 11) {
        this.setState({isPhoneValid: true});
        this.setState({isPhoneNoError: false});
      }
      if (
        this.state.name.length > 3 &&
        phone.length == 11 &&
        this.state.familyIncome.length > 2 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidCnic(phone) &&
        isValidIncome(this.state.familyIncome) &&
        isValidUsername(this.state.name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
    } else if (
      !(this.state.phone.length == 0 || this.state.phone.length == 1)
    ) {
      this.setState({phone: phone});
      if (phone.length == 11) {
        this.setState({isPhoneValid: true});
        this.setState({isPhoneNoError: false});
      }
      if (
        this.state.name.length > 3 &&
        phone.length == 11 &&
        this.state.familyIncome.length > 2 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidCnic(phone) &&
        isValidIncome(this.state.familyIncome) &&
        isValidUsername(this.state.name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
    }
  }
  onChangefamilyIncome(familyIncome) {
    if (familyIncome.length > 0) {
      this.setState({isFamilyIncomeError: false});
    } else {
      this.setState({isFamilyIncomeError: true});
    }
    if (!(this.state.familyIncome.length == 0 && familyIncome == '0')) {
      this.setState({familyIncome: familyIncome});
      if (familyIncome.length > 3) {
        this.setState({isFamilyIncomeValid: true});
      }
      if (
        this.state.name.length > 3 &&
        familyIncome.length > 3 &&
        this.state.address.length > 0 &&
        this.state.selectedVillageID > 0 &&
        isValidIncome(familyIncome) &&
        isValidUsername(this.state.name)
      ) {
        this.setState({enableBtn: true});
      } else {
        this.setState({enableBtn: false});
      }
    }
  }
  onChangeAddress(address) {
    if (address.length > 0) {
      this.setState({isAddressError: false});
    } else {
      this.setState({isAddressError: true});
    }
    this.setState({address: address});

    if (address.length > 0) {
      this.setState({isAddressValid: true});
    }
    if (
      this.state.name.length > 3 &&
      this.state.familyIncome.length > 2 &&
      address.length > 0 &&
      this.state.selectedVillageID > 0 &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onPickerChange(key, value) {
    const words = key.split('-');
    console.log('Words -> ' + words + ' : ' + value);
    this.setState({selectedVillageID: words[0], selectedVillage: words[1]});
    if (value > 0) {
      this.setState({isNaValid: true});
    }
    if (
      this.state.name.length > 3 &&
      this.state.familyIncome.length > 2 &&
      this.state.address.length > 0 &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name) &&
      value > 0
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.cart.cart != nextProps.cart.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data != this.props.data) {
      this.onApiComplete(nextProps);
    }

    if (
      this.props?.route?.params?.address != nextProps?.route?.params?.address
    ) {
      this.nameRef.current.focus();
      this.setState({address: nextProps?.route?.params?.address.trim()});
    }
  }
  onApiComplete(props) {
    const {navigation} = this.props;
    const {data, loading, error} = props.data;
    if (error == null && data != null) {
      if (data.status == '200') {
        setValue(OFFLINE_NA_LIST, JSON.stringify(data.na));
        this.setState({dataSource: data.na});
        if (navigation.route?.params?.edit == true) {
          data.na.map((item, key) => {
            if (item.city_id == this.state.selectedVillageID) {
              this.setState({selectedVillage: item.city_name});
              this.setState({
                pickerSelectedOption: item.city_id + '-' + item.city_name,
              });
              console.log('val -> ' + item.city_id);
              this.forceUpdate();
            }
          });
        }
      }
    }
  }
  onSubmitEditing() {}

  onChange(value) {
    this.setState({value});
  }
  buttonPressed(itemValue) {
    this.setState({bisp: itemValue});
  }
  validateFarmerData() {
    var isValidData = true;
    let {name, cnic, phone, familyIncome, address} = this.state;
    let emptyName = isEmpty(name);
    let emptyCnic = isEmpty(cnic);
    let emptyPhone = isEmpty(phone);
    let emptyfamilyIncome = isEmpty(familyIncome);
    let emptyAddress = isEmpty(address);

    if (emptyName) {
      isValidData = false;
      this.setState({isNameValid: false});
      this.setState({nameErrorMsg: strings('errors.name_required')});
    } else {
      this.setState({isNameValid: true});
      this.setState({nameErrorMsg: ''});
    }
    if (emptyfamilyIncome) {
      isValidData = false;
      this.setState({isFamilyIncomeValid: false});
      this.setState({
        familyincomeErrorMsg: strings('errors.familymember_required'),
      });
    } else {
      this.setState({isFamilyIncomeValid: true});
      this.setState({familyincomeErrorMsg: ''});
    }
    if (emptyAddress) {
      isValidData = false;
      this.setState({isAddressValid: false});
      this.setState({addressErrorMsg: strings('errors.address_required')});
    } else {
      this.setState({isAddressValid: true});
      this.setState({addressErrorMsg: ''});
    }

    return isValidData;
  }
  onPress() {
    Keyboard.dismiss();

    var validStatus = this.validateFarmerData();
    let {
      name,
      cnic,
      phone,
      familyIncome,
      address,
      avatarSource,
      bisp,
      selectedVillageID,
      selectedVillage,
    } = this.state;

    if (validStatus) { 
      if (avatarSource === null) {
        alert(strings('errors.image_require'));
      } else {
        (async () => {
          const netInfoState = await internetStatusHandler()
          if(netInfoState?.isInternetReachable){
            this.setState({loading: false});
            if (this.state.isEditFlow) {
              this.props.navigation.navigate('AddFarmer3', {
                name: name,
                cnic: cnic,
                phone: phone,
                familyIncome: familyIncome,
                address: address,
                profile_image: avatarSource,
                bisp: bisp,
                selectedVillageID: selectedVillageID,
                selectedVillage: selectedVillage,
                edit: true,
                farmer: this.state.farmerData,
              });
            } else {
              this.props.navigation.navigate('AddFarmer3', {
                name: name,
                cnic: cnic,
                phone: phone,
                familyIncome: familyIncome,
                address: address,
                profile_image: avatarSource,
                bisp: bisp,
                selectedVillageID: selectedVillageID,
                selectedVillage: selectedVillage,
              });
            }
          } else {
            this.setState({loading: false});
            // alert(strings('errors.no_internet_connection'));

            //alert(strings('tag_animal.cnic_validity'));
            if (this.state.isEditFlow) {
              this.props.navigation.navigate('AddFarmer3', {
                name: name,
                cnic: cnic,
                phone: phone,
                familyIncome: familyIncome,
                address: address,
                profile_image: avatarSource,
                bisp: bisp,
                selectedVillageID: selectedVillageID,
                selectedVillage: selectedVillage,
                edit: true,
                farmer: this.state.farmerData,
              });
            } else {
              this.props.navigation.navigate('AddFarmer3', {
                name: name,
                cnic: cnic,
                phone: phone,
                familyIncome: familyIncome,
                address: address,
                profile_image: avatarSource,
                bisp: bisp,
                selectedVillageID: selectedVillageID,
                selectedVillage: selectedVillage,
              });
            }
          }
        })();
      }
    }
  }
  selectPhotoTapped = async () => {
    const imageOptions = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };
    if (this.state.fromCamera == true) {
      await launchCamera(imageOptions, response => {
        //  console.log('Response = ', response);

        if (response.didCancel) {
          //console.log('User cancelled image picker');
        } else if (response.error) {
          //console.log('ImagePicker Error: ', response.error);
        } else if (response.customButton) {
          //console.log('User tapped custom button: ', response.customButton);
        } else {
          console.log('User tapped custom button: ', response);

          const source = {uri: response?.assets[0]?.uri};
          this.setState({
            avatarSource: source,
          });
          console.log('User tapped custom button: ', this.state.avatarSource);
        }
      });
    } else {
      await launchImageLibrary(imageOptions, response => {
        //  console.log('Response = ', response);

        if (response.didCancel) {
          //console.log('User cancelled image picker');
        } else if (response.error) {
          //console.log('ImagePicker Error: ', response.error);
        } else if (response.customButton) {
          //console.log('User tapped custom button: ', response.customButton);
        } else {
          console.log('User tapped custom button: ', response);

          const source = {uri: response?.assets[0]?.uri};
          this.setState({
            avatarSource: source,
          });
          console.log('User tapped custom button: ', this.state.avatarSource);
        }
      });
    }
  };

  goBack() {
    this.props.navigation.replace('Home', {show: true});
  }

  onPhotoTakePress(value) {
    this.setState(
      {
        fromCamera: value,
      },
      () => {
        this.selectPhotoTapped();
      },
    );
  }
  render() {
    return (
      <View style={{flex: 1, backgroundColor: '#fff'}}>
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
        <ScrollView bounces={true} showsVerticalScrollIndicator={false}>
          <StatusBar
            backgroundColor="#E25A2A"
            barStyle="light-content"
            translucent={false}
          />

          <View style={AddFarmerStyle_.container}>
            <TextField_
              label={strings('farmer_registration.name_title')}
              icon={require('../../assets/images/icon_user.png')}
              errMessage={this.state.nameErrorMsg}
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={this.state.isNameValid}
              onChangeText={name => this.onChangeName(name)}
              onSubmitEditing={name => {
                console.log('length:::', this.state.name.length);
                if (this.state.name.length == 0) {
                  this.setState({isNameError: true});
                }
                this.cnicRef.current.focus();
              }}
              onBlur={() => {
                if (this.state.name.length == 0) {
                  this.setState({isNameError: true});
                }
              }}
              isError={this.state.isNameError}
              value={this.state.name}
              maxLength={50}
              refers={this.nameRef}
              returnKeyType="next"
            />
            <TextField_
              label={strings('farmer_registration.cnic_title')}
              errMessage={this.state.cnicErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isCnicValid}
              onChangeText={cnic => this.onChangeCnic(cnic)}
              icon={require('../../assets/images/icon_contact.png')}
              keyboardType="numeric"
              onSubmitEditing={cnic => {
                if (this.state.cnic.length == 13) {
                  this.setState({isCnicError: false});
                } else {
                  this.setState({isCnicError: true});
                }
                this.phoneRef.current.focus();
              }}
              onBlur={() => {
                if (this.state.cnic.length == 13) {
                  this.setState({isCnicError: false});
                } else {
                  this.setState({isCnicError: true});
                }
              }}
              isError={this.state.isCnicError}
              value={this.state.cnic}
              maxLength={13}
              refers={this.cnicRef}
              returnKeyType="next"
              placeholder="1111111111111"
            />
            <TextField_
              label={strings('farmer_registration.phone_title')}
              icon={require('../../assets/images/icon_phone.png')}
              errMessage={this.state.phoneErrorMsg}
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={this.state.isPhoneValid}
              keyboardType="numeric"
              value={this.state.phone}
              onChangeText={phone => this.onChangePhone(phone)}
              onSubmitEditing={phone => {
                if (this.state.phone.length == 11) {
                  this.setState({isPhoneNoError: false});
                } else {
                  this.setState({isPhoneNoError: true});
                }
                this.familyIncomeRef.current.focus();
              }}
              onBlur={() => {
                if (this.state.phone.length == 11) {
                  this.setState({isPhoneNoError: false});
                } else {
                  this.setState({isPhoneNoError: true});
                }
              }}
              isError={this.state.isPhoneNoError}
              maxLength={11}
              refers={this.phoneRef}
              returnKeyType="next"
              placeholder="03xxxxxxxxx"
              // isError={true}
            />
            <TextField_
              label={strings('farmer_registration.family_members_title')}
              errMessage={this.state.familyincomeErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isFamilyIncomeValid}
              keyboardType="numeric"
              onChangeText={familyIncome =>
                this.onChangefamilyIncome(familyIncome)
              }
              icon={require('../../assets/images/money_icon.png')}
              onSubmitEditing={address => {
                if (this.state.familyIncome.length == 0) {
                  this.setState({isFamilyIncomeError: true});
                } else {
                  this.setState({isFamilyIncomeError: false});
                }
                // this.adressRef.current.focus();
              }}
              onBlur={() => {
                if (this.state.familyIncome.length == 0) {
                  this.setState({isFamilyIncomeError: true});
                } else {
                  this.setState({isFamilyIncomeError: false});
                }
              }}
              isError={this.state.isFamilyIncomeError}
              refers={this.familyIncomeRef}
              value={this.state.familyIncome}
              maxLength={6}
              returnKeyType="next"
            />
            <TextField_
              label={strings('farmer_registration.address_title')}
              icon={require('../../assets/images/icon_home.png')}
              multiline
              //numberOfLines={10}
              errMessage={this.state.addressErrorMsg}
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={this.state.isAddressValid}
              //keyboardType='email-address'
              onChangeText={address => this.onChangeAddress(address)}
              // onSubmitEditing={address => this.onSubmitEditing()}
              refers={this.adressRef}
              value={this.state.address.trim()}
              //    value={this.state.address}
              maxLength={50}
              returnKeyType="done"
              onBlur={() => {
                if (this.state.address.length == 0) {
                  this.setState({isAddressError: true});
                } else {
                  this.setState({isAddressError: false});
                }
              }}
              isError={this.state.isAddressError}
              blurOnSubmit={true}
              location={true}
              onLocationPress={async() =>{
                const netInfoState = await internetStatusHandler();
                if (netInfoState?.isInternetReachable) {
                    this.props.navigation.navigate('GoogleMapView');
                }
              }}
            />
              <TextInput
                ref={(ref) => (this.textInputRef = ref)}
                style={{
                  borderWidth: this.state.address?.length > 0 ? 1 : 0.5,
                  borderColor:
                    this.state.address?.length > 0
                      ? 'green'
                      : globals.COLOR.INPUTBORDER,
                  paddingHorizontal: widthPercentageToDP(2),
                  color: 'black',
                  width: widthPercentageToDP(80),
                  marginTop: heightPercentageToDP(2),
                  minHeight: normalize(50),
                  textAlign: isRTL ? 'right' : 'left',
                  fontFamily: 'Roboto-Regular',
                  fontSize: normalize(16),
                }}
                placeholder="کسان کا پتہ"
                placeholderTextColor={'grey'}
                multiline
                defaultValue={this.state.address?.trim()}
                onChangeText={address => this.onChangeAddress(address)}
              />
            <DropDown_
              value={this.state.pickerSelectedOption}
              label={strings('farmer_registration.village_title')}
              isValid={this.state.isNaValid}
              icon={require('../../assets/images/icon_na.png')}
              dataSource={this.state?.dataSource}
              onPickerChange={(key, value) => this.onPickerChange(key, value)}
            />

            <Text style={CommonStyle_.switchFieldLabel}>
              {strings('farmer_registration.fund')}
            </Text>

            <View style={tagAnimal_.animalTypeInerBox}>
            </View>
            <View
              style={{
                borderWidth: 1,
                width: '85%',
                marginTop: 20,
                backgroundColor: 'white',
                borderColor: 'green',
              }}>
              <Picker
                selectedValue={this.state.bisp}
                onValueChange={(itemValue, itemIndex) =>
                  this.buttonPressed(itemValue)
                }
                dropdownIconColor={'#000'}
                style={{
                  color: '#000',
                  width: '100%',
                }}>
                {this.state.fundingOptions.map((item, key) => (
                  <Picker.Item
                    label={item.label}
                    value={item.value}
                    key={key}
                    color="#000"
                  />
                ))}
              </Picker>
            </View>

            {this.state.avatarSource === null ? null : this.state.isEditFlow &&
              typeof this.state.avatarSource == 'string' &&
              this.state.avatarSource.includes('http') ? (
              <Image
                style={{
                  width: heightPercentageToDP(25),
                  height: heightPercentageToDP(25),
                  borderRadius: heightPercentageToDP(25) / 2,
                  marginTop: heightPercentageToDP(5),
                }}
                source={{uri: this.state.avatarSource}}
              />
            ) : (
              <Image
                style={{
                  width: heightPercentageToDP(25),
                  height: heightPercentageToDP(25),
                  borderRadius: heightPercentageToDP(25) / 2,
                  marginTop: heightPercentageToDP(5),
                }}
                source={this.state.avatarSource}
              />
            )}
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TouchableOpacity
                style={AddFarmerStyle_.buttonImage}
                onPress={() => {
                  this.onPhotoTakePress(true);
                }}
                underlayColor="#99d9f4">
                {this.state.isEditFlow &&
                typeof this.state.avatarSource == 'string' &&
                this.state.avatarSource.includes('http') ? (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/cameraButton.png')}
                  />
                ) : this.state.avatarSource === null ? (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/cameraButton.png')}
                  />
                ) : (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/cameraButton.png')}
                  />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={AddFarmerStyle_.buttonImage}
                onPress={() => {
                  this.onPhotoTakePress(false);
                }}
                underlayColor="#99d9f4">
                {this.state.isEditFlow &&
                typeof this.state.avatarSource == 'string' &&
                this.state.avatarSource.includes('http') ? (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/Gallery.png')}
                  />
                ) : this.state.avatarSource === null ? (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/Gallery.png')}
                  />
                ) : (
                  <Image
                    style={AddFarmerStyle_.camera}
                    resizeMode="contain"
                    source={require('../../assets/images/Gallery.png')}
                  />
                )}
              </TouchableOpacity>
            </View>

            <Button_
              isEnabled={
                // this.state.enableBtn
                //   ? 
                  this.state.phone.length == 11 &&
                    this.state.cnic.length == 13
                    && this.state.familyIncome>0
                    && this.state.name?.length>=3&& this.state.address?.length>0&&this.state.avatarSource != null
                  //   ? true
                  //   : false
                  // : this.state.enableBtn
              }
              isImgBtn={true}
              onPress={() => this.onPress()}
              text=""
              isBorder={true}
            />
          </View>

          <View style={{height: 20}} />
        </ScrollView>
        {this.state.loading && <Loader_ />}
      </View>
    );
  }
}
