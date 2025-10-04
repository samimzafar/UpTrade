import React from 'react';
import { CommonActions, StackActions } from '@react-navigation/native';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert, ScrollView,
  TouchableOpacity,
  Keyboard,
  DeviceEventEmitter,
  I18nManager,
  StatusBar,
  View,
  TouchableHighlight
}
  from 'react-native';
import { AddFarmerStyle2_ } from "../../styles/index"
// import { MainTab } from "../../navigation/TabNavigator";
import { createStackNavigator, createAppContainer, createMaterialTopTabNavigator } from 'react-navigation';

import { strings, isRTL } from '../../locales/i18n';
import { normalize } from '../../helpers/NormalizeSize';
import { setValue } from '../../utilities/storageWrapper';
import { IS_LOGIN, USER_NAME, USER_ID, USER_IMAGE } from '../../utilities/constants';
import { getValue } from '../../utilities/storageWrapper';
import { isWithSafeArea } from '../../utilities/deviceInfo';
import { Loader_ } from '../../shared/index';
import { Header_ } from '../../shared/index';
import { Button_ } from '../../components/shared/index';

import {
  goatIcon, goatSelectedIcon, cowIcon, cowSelectedIcon, sheepIcon, sheepSelectedIcon, buffalloIcon, buffalloSelectedIcon
} from '../../utilities/images'

import { Tab, Tabs, TabHeading, Icon, Header, DefaultTabBar, Container } from 'native-base';

import AnimalForm_ from './AnimalForm'


// const MainTab = createMaterialTopTabNavigator(
//   {
//      A: AnimalForm_,
//      B: AnimalForm_,
//      C: AnimalForm_,
//      D: AnimalForm_,
//   },
//   {
//     tabBarPosition: 'top',

//   }
// );



const { width, height } = Dimensions.get('window');
let deviceWidth = width - 100;

export default class AddFarmer2 extends React.Component {
  state = {
    loading: false,
    name: '',
    cnic: '',
    phone: '',
    family_members: '',
    address: '',
    customStyleIndex: 0,
    customStyleIndex2: 0,
    profile_image: '',
    values: [{ 'Without_teeth': '0', 'two_teeth': '0', 'four_teeth': '0', 'six_teeth': '0' },
    { 'Without_teeth': '0', 'two_teeth': '0', 'four_teeth': '0', 'six_teeth': '0' },
    { 'Without_teeth': '0', 'two_teeth': '0', 'four_teeth': '0', 'six_teeth': '0' },
    { 'Without_teeth': '0', 'two_teeth': '0', 'four_teeth': '0', 'six_teeth': '0' }]
  }

  static navigationOptions = {
    title: strings('farmer_registration.title'),
    headerStyle: { backgroundColor: '#E25A2A' },
    headerTitleStyle: { color: 'white' },
    headerTintColor: 'white',
  }

  constructor(props) {
    super(props)
    this.updateState = this.updateState.bind(this);
    this.onTabChange = this.onTabChange.bind(this);



  }
  handleCustomIndexSelect = (index) => {
    this.setState({
      customStyleIndex: index
    });
  }
  componentDidMount() {
    const { navigation } = this.props;
    const name = navigation.getParam('name', '');

    //alert(navigation.getParam('name', ''))
    //alert(navigation.getParam('profile_image', ''))

    this.setState
      ({
        name: navigation.getParam('name', ''),
        cnic: navigation.getParam('cnic', ''),
        phone: navigation.getParam('phone', ''),
        familyIncome: navigation.getParam('familyIncome', ''),
        address: navigation.getParam('address', ''),
        profile_image: navigation.getParam('profile_image', '')
      })

    //console.log(this.state.name)

    // if (Platform.OS == 'android')
    // {
    //   setTimeout(()=>{
    //     this.setState({customStyleIndex:2})
    //     setTimeout(()=>{
    //       this.setState({customStyleIndex:0})
    //       },0.1)
    //     },0.1)
    // }





  }

  componentWillReceiveProps(nextProps) {


  }
  onAuthComplete(props) {


  }
  async _handlePress() {

    Keyboard.dismiss();
    this.state.full_name;
    this.state.cnic;
    this.state.phone;
    this.state.family_members;
    this.state.address;


  }

  goBack() {
    this.props.navigation.goBack(null);

  }


  updateState = (data) => {
    let newValues = this.state.values
    let obj = newValues[this.state.customStyleIndex]

    obj.Without_teeth = data[0].count
    obj.two_teeth = data[1].count
    obj.four_teeth = data[2].count
    obj.six_teeth = data[3].count
    newValues[this.state.customStyleIndex] = obj

    this.setState({ values: newValues })

  }

  submitRegistrationForm() {

    if (this.state.customStyleIndex < 3) {
      this.setState({ customStyleIndex: this.state.customStyleIndex + 1 });

      return
    }




    this.setState({ loading: true });
    this.props.addFarmerAPI(this.state.name, this.state.cnic, this.state.phone, this.state.familyIncome, this.state.address, this.state.profile_image, this.state.values);


  }

  componentWillReceiveProps(nextProps) {
    //alert("componentWillReceiveProps")
    if (nextProps.data != this.props.data && nextProps.data.data != "") {
      this.onAddApiComplete(nextProps);
    }

  }

  onAddApiComplete(props) {
    const { data, loading, error } = props.data;
    this.setState({ loading: false });

    if (data.status == 201) {

      alert(strings('farmer_registration.farmer_added_successfully'))

      this.props.navigation.
        navigate("Home", { show: true });

    } else if (data.status == 400) {

      alert(strings('errors.user_already_exists'))
    }
    else {
      //alert(strings('errors.login_error'));
      alert(data.message)

    }

  }
  onTabChange(value) {
    console.log(value)

    this.setState({ customStyleIndex: value });
    //this._tabs.goToPage(value);


  }
  render() {

    const { navigate } = this.props.navigation;
    // console.log("a dummy string" + this.state.haveData);


    return (
      <View style={AddFarmerStyle2_.container}>
        <StatusBar backgroundColor="transparent"
          barStyle="light-content"
          translucent={true} />
        <View style={{ flex: 10, justifyContent: 'center' }}>
          <Header_
            title={strings('farmer_registration.title')}
            onPress={() => this.goBack()}
            hideBack={false}
            hideLogout={true}
          />
        </View>
        <View style={{
          flex: 90,
          justifyContent: 'center',
          backgroundColor: 'red',
        }}>
          <MainTab updateState={this.updateState} />
        </View>
      </View>
    );
  }
}




{/* <Tabs   
  ref={(c) => this._tabs = c}
  style={{backgroundColor:'white',height: height - ((isWithSafeArea ? normalize(85) : normalize(72)) + 100)}}
  tabBarUnderlineStyle={{ backgroundColor: '#E25A2A' }}
       onChangeTab={({ i, ref, from }) => this.onTabChange(i)}
       page={this.state.customStyleIndex}
       initialPage={3}
       renderTabBar={() => <DefaultTabBar initialPage={3} />}    >
  
  <Tab heading={ <TabHeading style={{backgroundColor:'white'}}>{this.state.customStyleIndex == 0?
    <Image source={goatSelectedIcon}/> :
     <Image source={goatIcon}  />}</TabHeading>}>
     <AnimalForm_ updateState={this.updateState} /> 
  </Tab>
  <Tab heading={ <TabHeading style={{backgroundColor:'white'}}>{this.state.customStyleIndex == 1?
<Image source={sheepSelectedIcon}/> :
<Image source={sheepIcon}  />}</TabHeading>}>
     <AnimalForm_ updateState={this.updateState} /> 
  </Tab>
  <Tab heading={ <TabHeading style={{backgroundColor:'white'}}>{this.state.customStyleIndex == 2?
<Image source={cowSelectedIcon}/> :
<Image source={cowIcon}  />}</TabHeading>}>
     <AnimalForm_ updateState={this.updateState} /> 
  </Tab>
  <Tab heading={ <TabHeading style={{backgroundColor:'white'}}>{this.state.customStyleIndex == 3?
<Image source={buffalloSelectedIcon}/> :
<Image source={buffalloIcon}  />}</TabHeading>}>
     <AnimalForm_ updateState={this.updateState} /> 
  </Tab>
  
</Tabs>
 */}