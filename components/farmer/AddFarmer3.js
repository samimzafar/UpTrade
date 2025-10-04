import * as React from 'react';
import {
  DeviceEventEmitter,
  View,
  StyleSheet,
  Dimensions,
  Image,
  StatusBar,
  Platform,
  BackHandler,
  TouchableOpacity,
  Text,
  I18nManager,
} from 'react-native';
import {TabView, SceneMap, TabBar} from 'react-native-tab-view';
import AnimalForm from '../farmer/AnimalForm';
import {useHeaderHeight} from '@react-navigation/elements';
import {Button_} from '../shared/index';
import {strings} from '../../locales/i18n';
import {setValue, getValue} from '../../utilities/storageWrapper';
import {Loader_} from '../shared/index';
const {width, height} = Dimensions.get('window');
import {isWithSafeArea} from '../../utilities/deviceInfo';

// import Ionicons from 'react-native-vector-icons/Ionicons'

const globalHeight =
  height - (20 + (Platform.OS == 'ios' ? 120 : isWithSafeArea() ? 120 : 160));

import {USER_ID, FARMER_ADDED_EVENT} from '../../../app/utilities/constants';
import {HomeStyle_, checkoutStyle_, CommonStyle_} from '../../styles';
import {logoutUser} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';

const getTabBarIcon = (props, index) => {
  const {route} = props;

  const focused = index;

  var selected;
  var unselected;
  var img;

  if (route.key == 'goat') {
    selected = require('../../assets/images/tabs/goat_selected.png');
    unselected = require('../../assets/images/tabs/goat_unselected.png');
    img = focused == 0 ? selected : unselected;
  }
  if (route.key == 'sheep') {
    selected = require('../../assets/images/tabs/sheep_selected.png');
    unselected = require('../../assets/images/tabs/sheep_unselected.png');
    img = focused == 1 ? selected : unselected;
  }
  if (route.key == 'cow') {
    selected = require('../../assets/images/tabs/cow_selected.png');
    unselected = require('../../assets/images/tabs/cow_unselected.png');
    img = focused == 2 ? selected : unselected;
  }
  if (route.key == 'buffalo') {
    selected = require('../../assets/images/tabs/buffalo_selected.png');
    unselected = require('../../assets/images/tabs/buffalo_unselected.png');
    img = focused == 3 ? selected : unselected;
  }
  // console.log('Name/Icon: ' + focused + " " + route.icon);

  return (
    <Image
      style={{
        width: 30,
        height: 30,
        justifyContent: 'center',
      }}
      resizeMode="contain"
      source={img}
    />
  );
};

export default class AddFarmer3 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      name: '',
      cnic: '',
      alertPresent: false,
      phone: '',
      family_members: '',
      address: '',
      profile_image: '',
      created_by: '',
      bisp: '',
      selectedVillageID: '',
      selectedVillage: '',
      isEditFlow: false,
      farmerData: '',
      nextBtnState: false,
      index: 0,
      routes: [
        {key: 'goat', icon: 'goat'},
        {key: 'sheep', icon: 'sheep'},
        {key: 'cow', icon: 'cow'},
        {key: 'buffalo', icon: 'buffalo'},
      ],
    };
    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);

    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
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
    console.log('isRTl ', I18nManager.isRTL);
    var toothData = {
      without_teeth: '0',
      two_teeth: '0',
      four_teeth: '0',
      six_teeth: '0',
    };
    var genders = {
      male: toothData,
      female: toothData,
    };
    var allAnimals = {
      goat: genders,
      sheep: genders,
      cow: genders,
      buffalo: genders,
    };

    this.props.navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    this.props.navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),

      // navigate("AddFarmer3", { show: true })
    });
    setValue('animals_teeth_Values', JSON.stringify(allAnimals));

    const {navigation} = this.props;
    console.log('propss', this.props);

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
      animalDefaul: null,
    });

    this.setState({
      goat: [
        {
          name: '6-12',
          img: require('../../assets/images/teeth/no-teeth.png'),
          count: 0,
        },
        {
          name: '12-24',
          img: require('../../assets/images/teeth/2-teeth.png'),
          count: 0,
        },
        {
          name: '24-36',
          img: require('../../assets/images/teeth/4-teeth.png'),
          count: 0,
        },
        {
          name: '36+',
          img: require('../../assets/images/teeth/6-teeth.png'),
          count: 0,
        },
      ],
    });
    this.setState({
      cow: [
        {
          name: '6-12',
          img: require('../../assets/images/teeth/no-teeth.png'),
          count: 0,
        },
        {
          name: '12-24',
          img: require('../../assets/images/teeth/2-teeth.png'),
          count: 0,
        },
        {
          name: '24-36',
          img: require('../../assets/images/teeth/4-teeth.png'),
          count: 0,
        },
        {
          name: '36+',
          img: require('../../assets/images/teeth/6-teeth.png'),
          count: 0,
        },
      ],
    });
    this.setState({
      sheep: [
        {
          name: '6-12',
          img: require('../../assets/images/teeth/no-teeth.png'),
          count: 0,
        },
        {
          name: '12-24',
          img: require('../../assets/images/teeth/2-teeth.png'),
          count: 0,
        },
        {
          name: '24-36',
          img: require('../../assets/images/teeth/4-teeth.png'),
          count: 0,
        },
        {
          name: '36+',
          img: require('../../assets/images/teeth/6-teeth.png'),
          count: 0,
        },
      ],
    });
    this.setState({
      buffalo: [
        {
          name: '6-12',
          img: require('../../assets/images/teeth/no-teeth.png'),
          count: 0,
        },
        {
          name: '12-24',
          img: require('../../assets/images/teeth/2-teeth.png'),
          count: 0,
        },
        {
          name: '24-36',
          img: require('../../assets/images/teeth/4-teeth.png'),
          count: 0,
        },
        {
          name: '36+',
          img: require('../../assets/images/teeth/6-teeth.png'),
          count: 0,
        },
      ],
    });
    if (this.props.route.params.edit == true) {
      const farmer = this.props.route.params.farmer;
      this.setFarmerData(farmer);
      this.setState({isEditFlow: true});
      this.setState({farmerData: farmer});
    }
  }
  setFarmerData(farmer) {
    console.log('Farmer Data ->', farmer);
    const val = {
      goat: [farmer.goat, farmer.female_goat],
      sheep: [farmer.sheep, farmer.female_sheep],
      cow: [farmer.cow, farmer.female_cow],
      buffalo: [farmer.buffalo, farmer.female_buffalo],
    };
    this.setState({animalDefaul: val});
    // const gots= this.state.goat;
    // this.setState({goat[0] })
  }

  componentWillMount() {
    // I18nManager.allowRTL(false);
    // I18nManager.forceRTL(false);
    BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }

  componentWillUnmount() {
    // I18nManager.allowRTL(true);
    // I18nManager.forceRTL(true);
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }
  handleBackButtonClick() {
    console.log('bvack', this.state.index);
    if (this.state.index != 0) {
      const page = this.state.index - 1;
      this.setState({index: page});
      /**
       * When true is returned the event will not be bubbled up
       * & no other back action will execute
       */
      return true;
    }
    this.props.navigation.goBack(null);
    /**
     * Returning false will let the event to bubble up & let other event listeners
     * or the system's default back action to be executed.
     */
    return true;
  }
  nextBtn() {
    if (this.state.index == 0) {
      this.setState({index: 1});
    } else if (this.state.index == 1) {
      this.setState({index: 2});
    } else if (this.state.index == 2) {
      this.setState({index: 3});
      this.setState({nextBtnState: true});
    } else if (this.state.index == 3) {
      var created_by;

      (async () => {
        created_by = await getValue(USER_ID);

        this.setState({created_by: created_by});

        // this.setState({ loading: true });
        await this.setDataBack();
      })();
    }
  }

  setUser = (text, data) => {
    console.log('setDataFromChild4: ' + text);

    if (text == 'goat') {
      this.setState({goat: data});
      this.updateDataInState('sheep', this.state.sheep);
    } else if (text == 'sheep') {
      this.setState({sheep: data});
      this.updateDataInState('cow', this.state.cow);
    } else if (text == 'cow') {
      this.setState({cow: data});
      this.updateDataInState('buffalo', this.state.buffalo);
    } else if (text == 'buffalo') {
      this.setState({buffalo: data});
      this.performApi();
    }
  };

  performApi() {
    // debugger;
    if (this.state.isEditFlow) {
      this.props.navigation.navigate('FarmerPreview', {
        name: this.state.name,
        cnic: this.state.cnic,
        phone: this.state.phone,
        familyIncome: this.state.familyIncome,
        address: this.state.address,
        profile_image: this.state.profile_image,

        allData: this.state.allData,

        created_by: this.state.created_by,
        bisp: this.state.bisp,
        selectedVillageID: this.state.selectedVillageID,
        selectedVillage: this.state.selectedVillage,
        edit: true,
        farmer: this.state.farmerData,
      });
    } else {
      console.log(
        ' data -> ',
        this.state.name,
        ' ',
        this.state.cnic,
        ' ',
        this.state.phone,
        ' ',
        this.state.familyIncome,
        ' ',
        this.state.address,
        ' ',
        this.state.profile_image,
        '  ',
        this.state.allData,
        ' ',
        this.state.created_by,
        ' ',
        this.state.bisp,
        ' ',
        this.state.selectedVillageID,
        ' ',
        this.state.selectedVillage,
      );

      this.props.navigation.navigate('FarmerPreview', {
        name: this.state.name,
        cnic: this.state.cnic,
        phone: this.state.phone,
        familyIncome: this.state.familyIncome,
        address: this.state.address,
        profile_image: this.state.profile_image,

        allData: this.state.allData,

        created_by: this.state.created_by,
        bisp: this.state.bisp,
        selectedVillageID: this.state.selectedVillageID,
        selectedVillage: this.state.selectedVillage,
      });
    }
  }

  setDataBack() {
    (async () => {
      var allData = await getValue('animals_teeth_Values');
      this.setState({allData: allData});
      this.performApi();
    })();
  }

  updateDataInState(type, data) {
    var without_teeth;
    var two_teeth;
    var four_teeth;
    var six_teeth;

    (async () => {
      without_teeth = await getValue(type + 's_without_teeth');
      two_teeth = await getValue(type + 's_two_teeth');
      four_teeth = await getValue(type + 's_four_teeth');
      six_teeth = await getValue(type + 's_six_teeth');

      data[0].count = parseInt(without_teeth);
      data[1].count = parseInt(two_teeth);
      data[2].count = parseInt(four_teeth);
      data[3].count = parseInt(six_teeth);

      this.setUser(type, data);
    })();
  }

  componentWillReceiveProps(nextProps) {
    //alert("componentWillReceiveProps")
    if (this.props.cart.cart != nextProps.cart.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onAddApiComplete(nextProps);
    }
  }

  onAddApiComplete(props) {
    const {data, loading, error} = props.data;
    this.setState({loading: false});

    if (data.status == 201) {
      DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});

      alert(strings('farmer_registration.farmer_added_successfully'));

      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
    } else if (data.status == 400) {
      alert(strings('errors.user_already_exists'));
    } else {
      //alert(strings('errors.login_error'));
      alert(data.message);
    }
  }

  // _tabBarRenderIcon = ({ route, color }) => (
  //   <Ionicons name={route.icon} size={24} color={color} />
  // );

  render() {
    let first = () => (
      <AnimalForm
        type={'goat'}
        defaultValue={this.state.animalDefaul}
        userChange={(text, data) => {
          this.setUser(text, data);
        }}
      />
    );
    let second = () => (
      <AnimalForm
        type={'sheep'}
        defaultValue={this.state.animalDefaul}
        userChange={(text, data) => {
          this.setUser(text, data);
        }}
      />
    );
    let third = () => (
      <AnimalForm
        type={'cow'}
        defaultValue={this.state.animalDefaul}
        userChange={(text, data) => {
          this.setUser(text, data);
        }}
      />
    );
    let fourth = () => (
      <AnimalForm
        type={'buffalo'}
        defaultValue={this.state.animalDefaul}
        userChange={(text, data) => {
          this.setUser(text, data);
        }}
      />
    );

    return (
      <View style={{flex: 1, flexDirection: 'column'}}>
        <StatusBar
          backgroundColor="#E25A2A"
          barStyle="light-content"
          translucent={false}
        />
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
        <View style={{flexDirection: 'row', backgroundColor: 'green'}}>
          <TabView
            navigationState={this.state}
            lazy={true}
            // initialLayout={{
            //   width: Dimensions.get('window').width,

            // }
            // }
            renderScene={SceneMap({
              goat: first,
              sheep: second,
              cow: third,
              buffalo: fourth,
            })}
            style={{
              position: 'absolute',
              width: width,
              height: globalHeight,
              // backgroundColor: 'pink',
            }}
            renderIcon={this._renderIcon}
            renderTabBar={props => (
              <TabBar
                {...props}
                style={{backgroundColor: '#FAFAFA'}}
                scrollEnabled={false}
                indicatorStyle={{backgroundColor: '#E25A2A'}}
                renderIcon={props => getTabBarIcon(props, this.state.index)}
                // renderIcon={this._tabBarRenderIcon}
                // tabStyle={styles.bubble}
                labelStyle={styles.noLabel}
              />
            )}
            onIndexChange={index => this.setState({index})}
            initialLayout={{
              width: Dimensions.get('window').width,
              height: globalHeight,
            }}
          />
        </View>
        <View
          style={{
            position: 'absolute',
            top: globalHeight,
            left: 40,
            marginTop: 50,
            justifyContent: 'center',
            width: width - 80,
            height: 50,
          }}>
          <Button_
            style={{
              paddingTop: globalHeight,
              marginTop: globalHeight,
            }}
            onPress={() => this.nextBtn()}
            isEnabled={true}
            isImgBtn={true}
            title=""
            color="white"
            accessibilityLabel="Tap on Me"
          />
        </View>
        {this.state.loading && <Loader_ />}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  scene: {
    flex: 1,
  },
});
