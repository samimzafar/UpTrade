import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Keyboard,
  ScrollView,
  Picker,
  DeviceEventEmitter,
  View,
  I18nManager,
  BackHandler,
} from 'react-native';

import {getBuild, getVersion} from '../../utilities/deviceInfo';

import {strings, isRTL} from '../../locales/i18n';
import {HomeStyle_} from '../../styles/index';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {getValue} from '../../utilities/storageWrapper';
import {APP_VERSION} from '../../utilities/config';

import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
} from '../../utilities/constants';
import {CommonActions, StackActions} from '@react-navigation/native';

import CustomHeader from '../../shared/CustomHeader';
// let deviceWidth = Dimensions.get('window').width - 100;
const {width, height} = Dimensions.get('window');

let deviceWidth = width - 100;
var title, txt, yesBtn, noBtn, currentLan, test1, local_profile_image, a;

export default class Home extends React.Component {
  static navigationOptions = ({navigation}) => {
    const {state} = navigation;
    return {
      title: strings('home.title'),
      headerStyle: {backgroundColor: '#E25A2A'},
      headerTitleStyle: {color: 'white', alignSelf: 'center'},
      headerRight: (
        <TouchableOpacity onPress={() => state.params.handleSave()}>
          <Image
            style={{
              width: normalize(25),
              height: normalize(25),
              marginTop: Platform.OS == 'ios' ? 0 : normalize(10),
              marginRight: 20,
            }}
            resizeMode="contain"
            source={require('../../assets/images/icon_logout.png')}
          />
        </TouchableOpacity>
      ),
    };
  };

  constructor(props) {
    super(props);
    state = {
      login: '',
      username: '',
    };
  }
  goBack() {
    this.props.navigation.replace('Home', {show: true});
  }

  componentDidMount() {
    this.props.navigation.setParams({
      handleSave: () => this.logoutBtn_Tapped(),
    });
  }
  ChangeScreen(screen_id) {
    if (screen_id == 1) {
      this.props.navigation.navigate('AddFarmer3', {show: true});
    } else if (screen_id == 2) {
      this.props.navigation.navigate('AddFarmer2', '');
      //navigate("Home", { show: true });
    } else if (screen_id == 3) {
      this.props.navigation.navigate('AddFarmer1', {show: true});
    } else {
      this.props.navigation.navigate('AddFarmer3', '');
    }
  }

  showAlertForLogout(title, message) {
    if (!this.alertPresent) {
      this.alertPresent = true;
      Alert.alert(
        this.state.app_name,
        this.state.app_logout_txt,
        [
          // {text: 'Ask me later', onPress: () => console.log('Ask me later pressed')},
          {
            text: this.state.app_dialog_no,
            onPress: () => {
              console.log('Cancel Pressed');
              this.alertPresent = false;
            },
            style: 'cancel',
          },
          {
            text: this.state.app_dialog_yes,
            onPress: () => {
              this.alertPresent = false;
              this.logoutMethod();
            },
          },
        ],
        {cancelable: false},
      );
      // alert('Error: Invalid email or password')
    } else {
      this.alertPresent = false;
    }
  }

  logoutBtn_Tapped() {
    setValue(IS_LOGIN, '0');
    setValue(USER_NAME, '');
    setValue(USER_ID, '');
    setValue(USER_IMAGE, '');

    const resetAction = StackActions.reset({
      index: 0,
      key: null,
      actions: [CommonActions.navigate({routeName: 'SignIn'})],
    });
    this.props.navigation.dispatch(resetAction);
  }

  render() {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        stickyHeaderIndices={[1]}>
        <StatusBar
          backgroundColor="transparent"
          barStyle="light-content"
          translucent={true}
        />

        <View
          style={{
            width: width,
            height: height - 100,
            // backgroundColor: 'red',
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: 'blue',
              margin: 20,
              height: normalize(50),
            }}
            onPress={() => this.ChangeScreen(1)}>
            <Text style={[HomeStyle_.labelText_]}>
              {strings('home.segment_1')}
            </Text>
            {/* <View style={[HomeStyle_.boxes]}>
            </View> */}
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: 'blue',
              margin: 20,
              height: normalize(50),
            }}
            onPress={() => this.ChangeScreen(2)}>
            <Text style={[HomeStyle_.labelText_]}>
              {strings('home.segment_2')}
            </Text>
            {/* <View style={[HomeStyle_.boxes]}>
            </View> */}
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: 'blue',
              margin: 20,
              height: normalize(50),
            }}
            onPress={() => this.ChangeScreen(3)}>
            <Text style={[HomeStyle_.labelText_]}>
              {strings('home.segment_3')}
            </Text>
            {/* <View style={[HomeStyle_.boxes]}>
            </View> */}
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: 'blue',
              margin: 20,
              height: normalize(50),
            }}
            onPress={() => this.ChangeScreen(4)}>
            <Text style={[HomeStyle_.labelText_]}>
              {strings('home.segment_4')}
            </Text>
            {/* <View style={[HomeStyle_.boxes]}>
            </View> */}
          </TouchableOpacity>

          <View style={HomeStyle_.bottom}>
            <Text style={[HomeStyle_.versionText]}>{APP_VERSION}</Text>
          </View>
        </View>
      </ScrollView>
    );
  }
}

// //       style={{
//   flex: 1,
//   flexDirection: 'column',
//   justifyContent: 'center',
//   backgroundColor: 'red',
// }}
