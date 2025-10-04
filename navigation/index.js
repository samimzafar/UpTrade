import {CommonActions} from '@react-navigation/core';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {useEffect, useState} from 'react';
import {Image, Platform, Text, TouchableOpacity, View} from 'react-native';
import AgentHomeContainer from '../containers/agentHomeContainer';
import FarmerPreview from '../containers/farmerContainer';
import HomeContainer from '../containers/homeContainer';
import SignInContainer from '../containers/signInContainer';
import {navigate, navigationRef} from '../utilities/navigationServicce';

import Initial from '../components/auth/Initial';
// // import farmerRegistrationContainer from '../containers/farmerRegistrationContainer';
import FarmerDetail from '../containers/farmerDetailContainer';
import farmerNaListContainer from '../containers/farmerNaListContainer';
// import FarmerDetail from '../containers/farmerDetailContainer';
import AddFarmer3 from '../containers/addFarmerContainer';

import CheckOut from '../containers/checkoutContainer';
import PaymentScreen from '../containers/paymentContainer';

// import AddFarmer2 from '../containers/farmerContainer';
import TagView from '../containers/tagViewContainer';
import {checkoutStyle_, HomeStyle_} from '../styles';
// import AnimalForm from '../components/farmer/AnimalForm';

import AsyncStorage from '@react-native-async-storage/async-storage';
import BulkDetail from '../components/bulk-detail';
import BulkReceipt from '../components/bulkReceipt/BulkReceipt';
import BulkPayment from '../components/cart/BulkPayment';
import HealtCheck from '../components/health-check';
import LotTagList from '../components/lot-tag-list';
import CustomLogoutAlert from '../components/shared/CustomLogoutAlert';
import TagAnimalDetail from '../components/tag-animal-detail';
import ExistingFarmerForBulkAddition from '../containers/ExistingFarmerForBulkAddition';
import googleMapViewContainer from '../containers/googleMapViewContainer';
import SingleAnimalPreview from '../containers/singleAnimalPreviewContainer';
import {strings} from '../locales/i18n';
import {IS_LOGIN, NETWORK_STATE} from '../utilities/constants';
import {clearValues, getValue, setValue} from '../utilities/storageWrapper';
// // import {
// //   classesIcon, classesSelectedIcon,
// //   locationIcon, locationSelectedIcon,
// //   homeIcon, homeSelectedIcon,
// //   profileIcon, profileSelectedIcon,
// //   upcomingIcon, upcomingSelectedIcon
// // } from './../utilities/images';

// import { strings, isRTL, langCode } from '../locales/i18n';
// // import { LOCALE_STRINGS, LOCALE } from '../utilities/constants';
// // import { getValue } from '../utilities/storageWrapper';
// import { normalize } from '../helpers/NormalizeSize';
// // import sharedInstance, { getTabLabel } from '../utilities/sharedInstance';

// var screenName = 'Initial'

// // var home_label = strings('tabs.home')
// // var upcoming_label = strings('tabs.upcoming');
// // var classes_label = strings('tabs.classes');
// // var location_label = strings('tabs.location');
// // var profile_label = strings('tabs.profile');
// // var loyalty_label = strings('tabs.loyalty');

// import {
//   goatIcon, goatSelectedIcon, cowIcon, cowSelectedIcon, sheepIcon, sheepSelectedIcon, buffalloIcon, buffalloSelectedIcon
// } from '../utilities/images'

// const styles = StyleSheet.create({
//   icon: {
//     width: 50,
//     height: 24,
//     resizeMode: 'contain'
//   },
//   tab_lable: {
//     fontSize: normalize(8),
//     fontFamily: 'Hurme Geometric Sans 4',
//     fontWeight: '500',
//     alignContent: 'center',
//     alignItems: 'center',
//   }
// });

// const MainTab = createMaterialTopTabNavigator(
//   {

//     A1: {
//       screen: AnimalForm,
//       navigationOptions: {
//         tabBarIcon: ({ focused }) => {
//           const image = focused
//             ? goatSelectedIcon
//             : goatIcon
//           return (
//             <Image
//               source={image}
//               style={styles.icon}
//             />
//           )
//         },
//       },
//     },
//     B1: {
//       screen: AnimalForm,
//       navigationOptions: {
//         headerMode: 'screen',
//         tabBarIcon: ({ focused }) => {
//           const image = focused
//             ? sheepSelectedIcon
//             : sheepIcon
//           return (
//             <Image
//               source={image}
//               style={styles.icon}
//             />
//           )
//         },
//       },
//     },
//     C1: {
//       screen: AnimalForm,
//       navigationOptions: {
//         headerMode: 'screen',
//         tabBarIcon: ({ focused }) => {
//           const image = focused
//             ? cowSelectedIcon
//             : cowIcon
//           return (
//             <Image
//               source={image}
//               style={styles.icon}
//             />
//           )
//         }
//       },
//     },
//     D1: {
//       screen: AnimalForm,
//       navigationOptions: {
//         headerMode: 'screen',
//         tabBarIcon: ({ focused }) => {
//           const image = focused
//             ? buffalloSelectedIcon
//             : buffalloIcon
//           return (
//             <Image
//               source={image}
//               style={styles.icon}
//             />
//           )
//         }
//       },
//     },
//   },
//   {
//     lazy: false,
//     swipeEnabled: false,
//     tabBarOptions: {
//       showIcon: true,
//       showLabel: false,
//       scrollEnabled: true,
//       labelStyle: {
//         fontSize: 12,
//         color: 'white',
//       },
//       tabStyle: {
//         width: Dimensions.get('window').width / 4,
//       },
//       style: {
//         backgroundColor: 'white',
//       },
//       indicatorStyle: {
//         backgroundColor: '#E25A2A'
//       }
//     },
//   },
//   {
//     tabBarComponent: (props) => <tabBarComponent updateState={this.updateState} />
//   }
// );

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

const Stack = createNativeStackNavigator();
const onPressAlertPositiveDeleteButton = async () => {
  setAlertPresentDelete(false);
  const networkState = await getValue(NETWORK_STATE);

  clearValues();
  setValue(NETWORK_STATE, networkState);
  navigate('SignIn');
  // logoutUser(navigate)
};

const headerLeft = () => {
  return (
    <TouchableOpacity
      style={HomeStyle_.navCart}
      disabled={
        !(JSON.parse(cartCounter) != undefined && JSON.parse(cartCounter) != 0)
      }
      onPress={() => {
        navigate.setParams('Checkout', {farmer: JSON.parse(farmerDetail)});
      }}>
      <Image
        style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
        resizeMode="contain"
        source={require('../assets/images/ic_cart.png')}
      />
      {cartCounter != undefined && cartCounter != 0 && (
        <View style={checkoutStyle_.checkiutCounterContainer}>
          <Text style={checkoutStyle_.checkoutCounter}>
            {JSON.parse(cartCounter)}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

function Routes() {
  const [alertPresentDelete, setAlertPresentDelete] = useState(false);
  let farmerDetail = null;
  let cartCounter = null;
  useEffect(() => {
    getLocalData();
  }, []);
  const getLocalData = async () => {
    farmerDetail = await AsyncStorage.getItem('farmerDetails');
    cartCounter = await AsyncStorage.getItem('cartCounter');
    console.log('cartCounterfarmer', cartCounter);
  };
  return (
    <>
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator
          screenOptions={{
            headerTitleAlign: 'center',
            headerLeft: props =>
              Platform.OS == 'ios' ? (
                <TouchableOpacity
                  style={HomeStyle_.navCart}
                  disabled={
                    !(
                      JSON.parse(cartCounter) != undefined &&
                      JSON.parse(cartCounter) != 0
                    )
                  }
                  onPress={() => {
                    navigate.setParams('Checkout', {
                      farmer: JSON.parse(farmerDetail),
                    });
                  }}>
                  <Image
                    style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
                    resizeMode="contain"
                    source={require('../assets/images/ic_cart.png')}
                  />
                  {cartCounter != undefined && cartCounter != 0 && (
                    <View style={checkoutStyle_.checkiutCounterContainer}>
                      <Text style={checkoutStyle_.checkoutCounter}>
                        {JSON.parse(cartCounter)}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ) : (
                <View style={{paddingLeft: 12, alignItems: 'center'}}>
                  {/* {props?.canGoBack == false && (
                    <TouchableOpacity
                      style={HomeStyle_.navBtn}
                      onPress={() => {
                        // console.log('Delete back button');
                        // console.log('prinit props', props);
                        // navigation.goBack()
                        // setAlertPresentDelete(true)
                        // AsyncStorage.clear();
                        console.log('ref', navigationRef);
                      }}>
                      <Image
                        style={[HomeStyle_.navImage, {marginRight: 0}]}
                        resizeMode="contain"
                        source={require('../assets/images/ic_logout_icon_new.png')}
                      />
                    </TouchableOpacity>
                  )} */}
                </View>
              ),
            headerTitle: () => (
              <Image
                resizeMode="contain"
                style={HomeStyle_.navTitleImage}
                source={require('../assets/images/Uptrade_Logo_White.png')}
              />
            ),
            headerStyle: {backgroundColor: '#E25A2A'},
            headerTintColor: 'white',
            headerBackTitleStyle: {color: 'transparent'},
            headerRight: props =>
              Platform.OS == 'ios' ? (
                <View style={{paddingLeft: 12, alignItems: 'center'}}>
                  <TouchableOpacity
                    style={HomeStyle_.navBtn}
                    onPress={() => {
                      console.log('Delete back button');
                      console.log(props);
                      // navigation.goBack()
                      // setAlertPresentDelete(true)
                    }}>
                    <Image
                      style={[HomeStyle_.navImage, {marginRight: 0}]}
                      resizeMode="contain"
                      source={require('../assets/images/ic_logout_icon_new.png')}
                    />
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  style={HomeStyle_.navCart}
                  disabled={
                    !(
                      JSON.parse(cartCounter) != undefined &&
                      JSON.parse(cartCounter) != 0
                    )
                  }
                  onPress={() => {
                    navigate('Checkout', {
                      farmer: JSON.parse(farmerDetail),
                    });
                  }}>
                  <Image
                    style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
                    resizeMode="contain"
                    source={require('../assets/images/ic_cart.png')}
                  />
                  {cartCounter != undefined && cartCounter != 0 && (
                    <View style={checkoutStyle_.checkiutCounterContainer}>
                      <Text style={checkoutStyle_.checkoutCounter}>
                        {JSON.parse(cartCounter)}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
                // <View />
              ),
          }}>
          <Stack.Screen
            name="Initial"
            component={Initial}
            options={{
              headerRight: () => <View />,
            }}
          />
          <Stack.Screen
            name="SignIn"
            component={SignInContainer}
            options={{
              headerRight: () => <View />,
            }}
          />
          {/* <Stack.Screen name="DashBoard" component={DashBoardContainer} /> */}

          <Stack.Screen name="Home1" component={HomeContainer} />

          <Stack.Screen
            name="Home"
            component={AgentHomeContainer}
            options={{
              headerLeft: props => (
                <TouchableOpacity
                  style={HomeStyle_.navBtn}
                  onPress={() => {
                    // console.log('Delete back button');
                    // console.log('prinit props', props);
                    // props.navigation.navigate('SignIn');
                    console.log(props);
                    console.log(navigationRef);
                    // navigationRef?.current?.reset({})
                    // AsyncStorage.clear();
                    AsyncStorage.removeItem(IS_LOGIN);

                    navigationRef?.current?.dispatch(
                      CommonActions.reset({
                        index: 1,
                        routes: [{name: 'SignIn'}],
                      }),
                    );
                    // navigationRef.navigate?.('SignIn');
                    // setAlertPresentDelete(true)
                    // AsyncStorage.clear();
                    // console.log('ref', navigationRef);
                  }}>
                  <Image
                    style={[HomeStyle_.navImage, {marginRight: 0}]}
                    resizeMode="contain"
                    source={require('../assets/images/ic_logout_icon_new.png')}
                  />
                </TouchableOpacity>
              ),
            }}
          />
          <Stack.Screen
            name="ExistingFarmerForBulkAddition"
            component={ExistingFarmerForBulkAddition}
          />
          <Stack.Screen
            name="GoogleMapView"
            component={googleMapViewContainer}
          />

          <Stack.Screen name="FarmerDetail" component={FarmerDetail} />
          <Stack.Screen name="AddFarmer1" component={farmerNaListContainer} />
          <Stack.Screen name="Checkout" component={CheckOut} />
          <Stack.Screen name="Payment" component={PaymentScreen} />
          <Stack.Screen name="TagView" component={TagView} />
          <Stack.Screen name="AddFarmer3" component={AddFarmer3} />
          <Stack.Screen name="FarmerPreview" component={FarmerPreview} />
          <Stack.Screen
            name="SingleAnimalPreview"
            component={SingleAnimalPreview}
          />
          <Stack.Screen name="BulkPayment" component={BulkPayment} />
          <Stack.Screen name="BulkReceipt" component={BulkReceipt} />
          <Stack.Screen
            name="LotTagList"
            component={LotTagList}
            options={{
              headerRight: () => <View />,
            }}
          />
          <Stack.Screen
            name="HealtCheck"
            component={HealtCheck}
            options={{
              headerRight: () => <View />,
            }}
          />
          <Stack.Screen
            name="TagAnimalDetail"
            component={TagAnimalDetail}
            options={{
              headerRight: () => <View />,
            }}
          />
          <Stack.Screen
            name="BulkDetail"
            component={BulkDetail}
            options={{
              headerRight: () => <View />,
            }}
          />
          {/* < */}
          {/* <Stack.Screen name="AddFarmer2" component={MainTab} /> */}
        </Stack.Navigator>
      </NavigationContainer>

      <CustomLogoutAlert
        displayAlert={alertPresentDelete}
        displayAlertIcon={true}
        alertTitleText={'Alert Title from Props'}
        alertMessageText={strings('app.logout_txt')}
        displayPositiveButton={true}
        positiveButtonText={strings('farmer_registration.yes_')}
        displayNegativeButton={true}
        negativeButtonText={strings('farmer_registration.no_')}
        onPressPositiveButton={() => {
          onPressAlertPositiveDeleteButton();
        }}
        onPressNegativeButton={() => {
          setAlertPresentDelete(false);
        }}
      />
    </>
  );
}

// const NewAppNavigator = createStackNavigator(
//   {
//     Initial: {
//       screen: Initial,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     SignIn: {
//       screen: SignInContainer,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     Home1: {
//       screen: HomeContainer,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     Home: {
//       screen: AgentHomeContainer,
//       navigationOptions: {
//         gesturesEnabled: false,
//       }

//     },
//     AddFarmer1: {
//       screen: farmerNaListContainer,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     AddFarmer3: {
//       screen: AddFarmer3,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     Preview: {
//       screen: AnimalPreview,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     FarmerPreview: {
//       screen: FarmerPreview,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     FarmerDetail: {
//       screen: FarmerDetail,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     Checkout: {
//       screen: CheckOut,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     Payment: {
//       screen: PaymentScreen,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//     AddFarmer2: {
//       screen: MainTab,
//       navigationOptions: {
//         gesturesEnabled: false,
//         title: strings('tag_animal.title'),
//         headerStyle: { backgroundColor: '#E25A2A' },
//         headerTitleStyle: { color: 'white', textAlign: 'right' },
//         headerTintColor: 'white',
//         headerRight: (
//           <TouchableOpacity
//             onPress={() => state.handleSave()}
//           >
//             <Image
//               style={{
//                 width: normalize(20),
//                 height: normalize(20),
//               }}
//               resizeMode='contain'
//               source={require('../assets/images/icon_logout.png')} />
//           </TouchableOpacity>),

//       },
//     },
//     TagView: {
//       screen: TagView,
//       navigationOptions: {
//         gesturesEnabled: false,
//       },
//     },
//   },
//   {

//     initialRouteName: screenName,

//     headerMode: 'screen',

//     // mode: 'card',

//     // cardStyle: {backgroundColor: 'red'},

//     headerLayoutPreset: 'center', // default is 'left'

//     navigationOptions: {

//       gesturesEnabled: true,

//     },
//   }
// );

// const App = createAppContainer(NewAppNavigator);

export default Routes;

/*{
  initialRouteName: screenName,
  headerMode: 'screen',
  mode: 'card',
  cardStyle: {backgroundColor: 'red'},
  navigationOptions: {
    gesturesEnabled: true,
  },
}*/
