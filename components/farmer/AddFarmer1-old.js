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
} from 'react-native';
import {AddFarmerStyle_, CommonStyle_} from '../../styles/index';
import {strings, isRTL} from '../../locales/i18n';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
} from '../../utilities/constants';
import {getValue} from '../../utilities/storageWrapper';
import CustomHeader from '../../shared/CustomHeader';
import {CustomStylesheet} from '../../styles/index';
import ImagePicker from 'react-native-image-picker';
import {TextField_} from '../../components/shared/index';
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
import {NETWORK_STATE} from '../../../app/utilities/constants';
import {Loader_} from '../shared/index';
import {tagAnimal_} from '../../styles/index';

import {
  health_tick,
  health_cross,
  health_nutral,
  healthIcon,
} from './../../utilities/images';
import { internetStatusHandler } from '../../utilities/Methods';

const {width, height} = Dimensions.get('window');
let deviceWidth = width - 100;

export default class AddFarmer1 extends React.Component {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
    this.onChange = this.onChange.bind(this);
    this.selectPhotoTapped = this.selectPhotoTapped.bind(this);

    this.state = {
      loading: false,
      name: '',
      cnic: '',
      phone: '',
      familyIncome: '',
      address: '',
      avatarSource: null,
      bisp: false,
      enableBtn: false,
      isNameValid: true,
      isCnicValid: true,
      isPhoneValid: true,
      isFamilyIncomeValid: true,
      isAddressValid: true,
      isAvatarSourceValid: true,

      nameErrorMsg: '',
      cnicErrorMsg: '',
      phoneErrorMsg: '',
      familyincomeErrorMsg: '',
      addressErrorMsg: '',
      avatarSourceErrorMsg: '',
    };
  }
  onChangeName(name) {
    this.setState({name: name});

    if (name.length > 3) {
      this.setState({isNameValid: true});
    }
    if (
      name.length > 3 &&
      this.state.cnic.length == 13 &&
      this.state.phone.length == 11 &&
      this.state.familyIncome.length > 2 &&
      this.state.address.length > 14 &&
      isValidCnic(this.state.cnic) &&
      isValidCnic(this.state.phone) &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onChangeCnic(cnic) {
    this.setState({cnic: cnic});
    if (cnic.length == 13) {
      this.setState({isCnicValid: true});
    }
    if (
      this.state.name.length > 3 &&
      cnic.length == 13 &&
      this.state.phone.length == 11 &&
      this.state.familyIncome.length > 2 &&
      this.state.address.length > 14 &&
      isValidCnic(cnic) &&
      isValidCnic(this.state.phone) &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onChangePhone(phone) {
    this.setState({phone: phone});
    if (phone.length == 11) {
      this.setState({isPhoneValid: true});
    }
    if (
      this.state.name.length > 3 &&
      this.state.cnic.length == 13 &&
      phone.length == 11 &&
      this.state.familyIncome.length > 2 &&
      this.state.address.length > 14 &&
      isValidCnic(this.state.cnic) &&
      isValidCnic(phone) &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onChangefamilyIncome(familyIncome) {
    this.setState({familyIncome: familyIncome});
    if (familyIncome.length > 3) {
      this.setState({isFamilyIncomeValid: true});
    }
    if (
      this.state.name.length > 3 &&
      this.state.cnic.length == 13 &&
      this.state.phone.length == 11 &&
      familyIncome.length > 3 &&
      this.state.address.length > 14 &&
      isValidCnic(this.state.cnic) &&
      isValidCnic(this.state.phone) &&
      isValidIncome(familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }
  onChangeAddress(address) {
    this.setState({address: address});

    if (address.length > 14) {
      this.setState({isAddressValid: true});
    }
    if (
      this.state.name.length > 3 &&
      this.state.cnic.length == 13 &&
      this.state.phone.length == 11 &&
      this.state.familyIncome.length > 2 &&
      address.length > 14 &&
      isValidCnic(this.state.cnic) &&
      isValidCnic(this.state.phone) &&
      isValidIncome(this.state.familyIncome) &&
      isValidUsername(this.state.name)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }

  componentDidMount() {}

  componentWillReceiveProps(nextProps) {
    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onAddApiComplete(nextProps);
    }
  }
  onAddApiComplete(props) {
    const {data, loading, error} = props.data;
    this.setState({loading: false});

    if (data.status == 200) {
      alert(strings('errors.user_already_exists'));
    } else {
      let {name, cnic, phone, familyIncome, address, avatarSource, bisp} =
        this.state;

      this.props.navigation.navigate('AddFarmer3', {
        name: name,
        cnic: cnic,
        phone: phone,
        familyIncome: familyIncome,
        address: address,
        profile_image: avatarSource,
        bisp: bisp,
      });
    }
  }
  onSubmitEditing() {}
  onChange(value) {
    this.setState({value});
  }
  buttonPressed(text) {
    this.setState({bisp: text});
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
    if (emptyCnic) {
      isValidData = false;
      this.setState({isCnicValid: false});
      this.setState({cnicErrorMsg: strings('errors.cnic_required')});
    } else {
      if (cnic.length != 13) {
        isValidData = false;
        this.setState({isCnicValid: false});
        this.setState({cnicErrorMsg: strings('errors.invalid_cnic')});
      } else {
        this.setState({isCnicValid: true});
        this.setState({cnicErrorMsg: ''});
      }
    }
    if (emptyPhone) {
      isValidData = false;
      this.setState({isPhoneValid: false});
      this.setState({phoneErrorMsg: strings('errors.phone_required')});
    } else {
      if (phone.length != 11) {
        isValidData = false;
        this.setState({isPhoneValid: false});
        this.setState({phoneErrorMsg: strings('errors.invalid_phone')});
      } else {
        this.setState({isPhoneValid: true});
        this.setState({phoneErrorMsg: ''});
      }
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
    let {name, cnic, phone, familyIncome, address, avatarSource, bisp} =
      this.state;
    if (validStatus) {
      if (avatarSource === null) {
        alert(strings('errors.image_require'));
      } else {
        (async () => {
          const netInfoState = await internetStatusHandler()
          if(netInfoState?.isInternetReachable){
            this.setState({loading: true});
            this.props.farmerRegistrationAPI(cnic);
          } else {
            this.setState({loading: false});
            // alert(strings('errors.no_internet_connection'));

            alert(strings('tag_animal.cnic_validity'));
            this.props.navigation.navigate('AddFarmer3', {
              name: name,
              cnic: cnic,
              phone: phone,
              familyIncome: familyIncome,
              address: address,
              profile_image: avatarSource,
              bisp: bisp,
            });
          }
        })();
      }
    }
  }
  selectPhotoTapped() {
    const imageOptions = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };

    ImagePicker.showImagePicker(imageOptions, response => {
      //  console.log('Response = ', response);

      if (response.didCancel) {
        //console.log('User cancelled image picker');
      } else if (response.error) {
        //console.log('ImagePicker Error: ', response.error);
      } else if (response.customButton) {
        //console.log('User tapped custom button: ', response.customButton);
      } else {
        const source = {uri: response.uri};

        this.setState({
          avatarSource: source,
        });
      }
    });
  }

  goBack() {
    this.props.navigation.replace('Home', {show: true});
  }

  static navigationOptions = {
    title: strings('farmer_registration.title'),
    headerStyle: {backgroundColor: '#E25A2A'},
    headerTitleStyle: {color: 'white', alignSelf: 'center'},
    headerTintColor: 'white',
    headerBackTitleStyle: {color: 'transparent'},
  };
  render() {
    const {navigate} = this.props.navigation;
    return (
      <View>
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
              onSubmitEditing={name => this.onSubmitEditing()}
              value={this.state.name}
              maxLength={50}
            />
            <TextField_
              label={strings('farmer_registration.cnic_title')}
              errMessage={this.state.cnicErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isCnicValid}
              onChangeText={cnic => this.onChangeCnic(cnic)}
              icon={require('../../assets/images/icon_contact.png')}
              keyboardType="numeric"
              onSubmitEditing={cnic => this.onSubmitEditing()}
              value={this.state.cnic}
              maxLength={13}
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
              onSubmitEditing={phone => this.onSubmitEditing()}
              maxLength={11}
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
              onSubmitEditing={familyIncome => this.onSubmitEditing()}
              value={this.state.familyIncome}
              maxLength={6}
            />
            <TextField_
              label={strings('farmer_registration.address_title')}
              icon={require('../../assets/images/icon_home.png')}
              multiline={true}
              numberOfLines={10}
              errMessage={this.state.addressErrorMsg}
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={this.state.isAddressValid}
              //keyboardType='email-address'
              onChangeText={address => this.onChangeAddress(address)}
              onSubmitEditing={address => this.onSubmitEditing()}
              value={this.state.address}
              maxLength={50}
            />
            <Text style={CommonStyle_.switchFieldLabel}>
              {strings('farmer_registration.bisp')}
            </Text>

            <View style={tagAnimal_.animalTypeInerBox}>
              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity onPress={() => this.buttonPressed('true')}>
                  <Image resizeMode="contain" source={health_tick} />
                </TouchableOpacity>
              </View>

              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity onPress={() => this.buttonPressed('false')}>
                  <Image resizeMode="contain" source={health_cross} />
                </TouchableOpacity>
              </View>
            </View>

            {/* <View style={CommonStyle_.switchFieldView} > 
              <Switch
            onValueChange={(value) => this.setState({ bisp: value })}
              value={this.state.bisp}
            />
            </View> */}

            <TouchableOpacity
              style={AddFarmerStyle_.buttonImage}
              onPress={this.selectPhotoTapped.bind(this)}
              underlayColor="#99d9f4">
              {this.state.avatarSource === null ? (
                <Image
                  style={AddFarmerStyle_.camera}
                  resizeMode="contain"
                  source={require('../../assets/images/icon_camera.png')}
                />
              ) : (
                <Image
                  style={AddFarmerStyle_.avatar}
                  source={this.state.avatarSource}
                />
              )}
            </TouchableOpacity>

            <Button_
              isEnabled={this.state.enableBtn}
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
