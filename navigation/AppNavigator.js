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
  TabBarComponent
} from 'react-native';

import { createAppContainer, createMaterialTopTabNavigator } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack'
import HomeContainer from '../containers/homeContainer';
import AgentHomeContainer from '../containers/agentHomeContainer';
import SignInContainer from '../containers/signInContainer';
import FarmerPreview from '../containers/farmerContainer';

import Initial from '../components/auth/Initial';
// import farmerRegistrationContainer from '../containers/farmerRegistrationContainer';
import farmerNaListContainer from '../containers/farmerNaListContainer';
import AddFarmer3 from '../containers/addFarmerContainer';
// import FarmerDetail from '../components/preview/FarmerDetail';
import FarmerDetail from '../containers/farmerDetailContainer';

import CheckOut from '../containers/checkoutContainer';
import PaymentScreen from '../containers/paymentContainer';

// import AddFarmer2 from '../containers/farmerContainer';
import TagView from '../containers/tagViewContainer';
import AnimalForm from '../components/farmer/AnimalForm';

import SingleAnimalPreview from '../containers/singleAnimalPreviewContainer';


// import {
//   classesIcon, classesSelectedIcon,
//   locationIcon, locationSelectedIcon,
//   homeIcon, homeSelectedIcon,
//   profileIcon, profileSelectedIcon,
//   upcomingIcon, upcomingSelectedIcon
// } from './../utilities/images';

import { strings, isRTL, langCode } from '../locales/i18n';
// import { LOCALE_STRINGS, LOCALE } from '../utilities/constants';
// import { getValue } from '../utilities/storageWrapper';
import { normalize } from '../helpers/NormalizeSize';
// import sharedInstance, { getTabLabel } from '../utilities/sharedInstance';

var screenName = 'Initial'

// var home_label = strings('tabs.home')
// var upcoming_label = strings('tabs.upcoming');
// var classes_label = strings('tabs.classes');
// var location_label = strings('tabs.location');
// var profile_label = strings('tabs.profile');
// var loyalty_label = strings('tabs.loyalty');

import {
  goatIcon, goatSelectedIcon, cowIcon, cowSelectedIcon, sheepIcon, sheepSelectedIcon, buffalloIcon, buffalloSelectedIcon
} from './../utilities/images'


const styles = StyleSheet.create({
  icon: {
    width: 50,
    height: 24,
    resizeMode: 'contain'
  },
  tab_lable: {
    fontSize: normalize(8),
    fontFamily: 'Hurme Geometric Sans 4',
    fontWeight: '500',
    alignContent: 'center',
    alignItems: 'center',
  }
});

const MainTab = createMaterialTopTabNavigator(
  {

    A1: {
      screen: AnimalForm,
      navigationOptions: {
        tabBarIcon: ({ focused }) => {
          const image = focused
            ? goatSelectedIcon
            : goatIcon
          return (
            <Image
              source={image}
              style={styles.icon}
            />
          )
        },
      },
    },
    B1: {
      screen: AnimalForm,
      navigationOptions: {
        headerMode: 'screen',
        tabBarIcon: ({ focused }) => {
          const image = focused
            ? sheepSelectedIcon
            : sheepIcon
          return (
            <Image
              source={image}
              style={styles.icon}
            />
          )
        },
      },
    },
    C1: {
      screen: AnimalForm,
      navigationOptions: {
        headerMode: 'screen',
        tabBarIcon: ({ focused }) => {
          const image = focused
            ? cowSelectedIcon
            : cowIcon
          return (
            <Image
              source={image}
              style={styles.icon}
            />
          )
        }
      },
    },
    D1: {
      screen: AnimalForm,
      navigationOptions: {
        headerMode: 'screen',
        tabBarIcon: ({ focused }) => {
          const image = focused
            ? buffalloSelectedIcon
            : buffalloIcon
          return (
            <Image
              source={image}
              style={styles.icon}
            />
          )
        }
      },
    },
  },
  {
    lazy: false,
    swipeEnabled: false,
    tabBarOptions: {
      showIcon: true,
      showLabel: false,
      scrollEnabled: true,
      labelStyle: {
        fontSize: 12,
        color: 'white',
      },
      tabStyle: {
        width: Dimensions.get('window').width / 4,
      },
      style: {
        backgroundColor: 'white',
      },
      indicatorStyle: {
        backgroundColor: '#E25A2A'
      }
    },
  },
  {
    tabBarComponent: (props) => <tabBarComponent updateState={this.updateState} />
  }
);


// let TransitionConfiguration = () => {
//   return {
//     // Define scene interpolation, eq. custom transition
//     screenInterpolator: (sceneProps) => {

//       const { position, scene } = sceneProps;
//       const { index } = scene;

//       return MyTransition(index, position);
//     }
//   }
// };

const AppNavigator = createStackNavigator(
  {
    Initial: {
      screen: Initial,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    SignIn: {
      screen: SignInContainer,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    Home1: {
      screen: HomeContainer,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    Home: {
      screen: AgentHomeContainer,
      navigationOptions: {
        gesturesEnabled: false,
      }

    },
    AddFarmer1: {
      screen: farmerNaListContainer,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    AddFarmer3: {
      screen: AddFarmer3,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    SingleAnimalPreview: {
      screen: SingleAnimalPreview,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    FarmerPreview: {
      screen: FarmerPreview,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    FarmerDetail: {
      screen: FarmerDetail,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    Checkout: {
      screen: CheckOut,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    Payment: {
      screen: PaymentScreen,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
    AddFarmer2: {
      screen: MainTab,
      navigationOptions: {
        gesturesEnabled: false,
        title: strings('tag_animal.title'),
        headerStyle: { backgroundColor: '#E25A2A' },
        headerTitleStyle: { color: 'white', textAlign: 'right' },
        headerTintColor: 'white',
        headerRight: (
          <TouchableOpacity
            onPress={() => state.handleSave()}
          >
            <Image
              style={{
                width: normalize(20),
                height: normalize(20),
              }}
              resizeMode='contain'
              source={require('../assets/images/icon_logout.png')} />
          </TouchableOpacity>),

      },
    },
    TagView: {
      screen: TagView,
      navigationOptions: {
        gesturesEnabled: false,
      },
    },
  },
  {

    initialRouteName: screenName,

    headerMode: 'screen',

    // mode: 'card',

    // cardStyle: {backgroundColor: 'red'},

    headerLayoutPreset: 'center', // default is 'left'

    navigationOptions: {

      gesturesEnabled: true,

    },
  }
);

const App = createAppContainer(AppNavigator);

export default App;

/*{
  initialRouteName: screenName,
  headerMode: 'screen',
  mode: 'card',
  cardStyle: {backgroundColor: 'red'},
  navigationOptions: {
    gesturesEnabled: true,
  },
}*/