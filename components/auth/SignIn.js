import React from 'react';
import {CommonActions, StackActions} from '@react-navigation/native';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  DeviceEventEmitter,
  I18nManager,
  StatusBar,
  View,
} from 'react-native';
import {strings, isRTL} from '../../locales/i18n';
import {SignInStyle_} from '../../styles/index';
import {
  isEmailValid,
  isPasswordStrong,
  isEmpty,
  isNetworkReachable,
  isNetworkConnected,
  isValidCnic,
} from '../../helpers/validations';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {Button_} from '../../components/shared/index';
import {Loader_} from '../shared/index';
import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
} from '../../utilities/constants';
import {getValue} from '../../utilities/storageWrapper';
import {TextField_} from '../../components/shared/index';
const {width, height} = Dimensions.get('window');
let deviceWidth = width - 100;
import {NETWORK_STATE} from '../../../app/utilities/constants';
import { internetStatusHandler } from '../../utilities/Methods';

export default class SignIn extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      email: '03451238890',
      password: 'uptrade_test2',
      enableBtn: true,
      isEmailValid: true,
      isPasswordValid: true,
      emailErrorMsg: '',
      passwordErrorMsg: '',
    };

    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangePaasowrd = this.onChangePaasowrd.bind(this);
  }

  static navigationOptions = {
    //To hide the ActionBar/NavigationBar
    header: null,
  };
  componentDidMount() {
    // StatusBar.setHidden(false);

    (async () => {
      const value = await getValue(IS_LOGIN);
      // if (value === '1') {
      //   this.props.navigation.
      //     replace("Home", { show: true });
      // }
    })();
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onAuthComplete(nextProps);
    }
  }
  onAuthComplete(props) {
    const {data, loading, error} = props.data;
    this.setState({loading: false});

    if (data.status == 200) {
      // console.log("res ", data.data)
      setValue(IS_LOGIN, '1');
      setValue(USER_NAME, data.data.username);
      setValue(USER_ID, data.data.user_id.toString());
      setValue(USER_IMAGE, data.data.profile_image);
      //alert('Data > ' + data.message);

      this.props.navigation.replace('Home', {show: true});
    } else {
      alert(strings('errors.login_error'));
    }
  }

  validateSignInData() {
    var isValidData = true;
    let {email, password} = this.state;
    let emptyEmail = isEmpty(email);
    let emptyPwd = isEmpty(password);

    if (emptyEmail) {
      this.setState({isEmailValid: false});
      this.setState({emailErrorMsg: strings('errors.cnic_phone_required')});
      isValidData = false;
    } else {
      if (email.length == 11 || email.length == 13) {
        this.setState({isEmailValid: true});
        this.setState({emailErrorMsg: ''});
      } else {
        this.setState({isEmailValid: false});
        this.setState({emailErrorMsg: strings('errors.invalid_cnic_phone')});
        isValidData = false;
      }
    }

    if (emptyPwd) {
      isValidData = false;
      this.setState({isPasswordValid: false});
      this.setState({passwordErrorMsg: strings('errors.password_required')});
    } else {
      this.setState({isPasswordValid: true});
      this.setState({passwordErrorMsg: ''});
    }

    return isValidData;
  }

  onChangeEmail(email) {
    this.setState({email: email});

    if (email.length == 11 || email.length == 13) {
      this.setState({isEmailValid: true});
    }
    if (
      (email.length == 11 || email.length == 13) &&
      this.state.password.length > 0 &&
      isValidCnic(email)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }

  onChangePaasowrd(password) {
    this.setState({password: password});

    if (password.length > 0) {
      this.setState({isPasswordValid: true});
    }
    if (
      password.length > 0 &&
      (this.state.email.length == 11 || this.state.email.length == 13) &&
      isValidCnic(this.state.email)
    ) {
      this.setState({enableBtn: true});
    } else {
      this.setState({enableBtn: false});
    }
  }

  onSubmitEditing() {}
  async _handlePress() {
    Keyboard.dismiss();

    var validStatus = this.validateSignInData();

    if (validStatus) {
      this.setState({loading: true});
      let {email, password} = this.state;

      (async () => {
        const netInfoState = await internetStatusHandler()
        if(netInfoState?.isInternetReachable){
          this.props.signInUserAPI(email, password, '2423432423423423');
          // this.props.farmerNaListAPI(19);
        } else {
          this.setState({loading: false});
          alert(strings('errors.no_internet_connection'));
        }
      })();
    }
  }

  render() {
    const {navigate} = this.props.navigation;

    return (
      <View style={{flex: 1, backgroundColor: 'white'}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          stickyHeaderIndices={[1]}>
          <StatusBar
            backgroundColor="#E25A2A"
            barStyle="light-content"
            translucent={false}
          />
          <View style={{backgroundColor: 'white'}}>
            <View style={SignInStyle_.headerBox}>
              <Image
                style={SignInStyle_.headerImage}
                resizeMode="contain"
                source={require('../../assets/images/logo_orange-1.png')}
              />
            </View>
            <View style={SignInStyle_.headerLine} />
          </View>
          <View style={SignInStyle_.container}>
            <TextField_
              label={strings('sign_in.cnic_phone_title')}
              icon={require('../../assets/images/icon_user.png')}
              errMessage={this.state.emailErrorMsg}
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={this.state.isEmailValid}
              keyboardType="numeric"
              onChangeText={email => this.onChangeEmail(email)}
              onSubmitEditing={email => this.onSubmitEditing()}
              value={this.state.email}
              maxLength={11}
            />
            <TextField_
              label={strings('sign_in.password_title')}
              icon={require('../../assets/images/icon_password.png')}
              errMessage={this.state.passwordErrorMsg}
              isValid={this.state.isPasswordValid}
              ref={input => {
                this.password = input;
              }}
              onChangeText={password => this.onChangePaasowrd(password)}
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={password => this.onSubmitEditing()}
              value={this.state.password}
              secureTextEntry={true}
            />
          </View>
          <View
            style={{
              paddingTop: normalize(40),
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              style={{
                width: width - 80,
              }}>
              <Button_
                text=""
                isEnabled={this.state.enableBtn}
                isImgBtn={true}
                onPress={() => this._handlePress()}
                isBorder={true}
              />
            </View>
          </View>
        </ScrollView>
        {this.state.loading && <Loader_ />}
      </View>
    );
  }
}
