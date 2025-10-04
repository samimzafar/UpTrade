// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  * @flow
//  */

// import React, { Component } from "react";
// import {
//   Dimensions,
//   Platform,
//   StyleSheet,
//   Text, Animated,
//   View,
//   ScrollView,
//   Alert, FlatList,
//   StatusBar,
//   Linking,
//   NetInfo,
//   Image,
//   WebView,
//   TouchableOpacity,
//   RefreshControl,
//   ActivityIndicator, DeviceEventEmitter
// } from "react-native";

// import { Header_, Button_, MaskedText_, MaskedTextAndroid_, Loader_ } from "./index";
// import { getValue, setValue } from '../../utilities/storageWrapper';
// import { GOT_LMS, USER_DATA } from '../../utilities/constants';
// import TabNavigator from '../../navigation/TapNavigator';
// import { DstATopComposition, TextImage } from 'react-native-image-filter-kit'
// import { normalize } from '../../helpers/NormalizeSize';
// import { StackNavigator, NavigationActions, StackActions } from 'react-navigation';
// import sharedInstance from "../../utilities/sharedInstance"

// var shouldLoad_ = false
// // var TabNavigator = null
// class EmptyView extends React.Component {

//   constructor(props) {
//     console.log("Empty View constructor")
//     super(props);
//     this.state = {
//       shouldLoad: false
//     };
//   }

//   componentDidMount() {
//     console.log("Empty View componentDidMount")
//     DeviceEventEmitter.addListener('LogoutUser', this.logoutBtnTapped.bind(this))
//   }

//   componentWillUnmount() {
//     DeviceEventEmitter.removeListener('LogoutUser', this.logoutBtnTapped)
//   }

//   logoutBtnTapped() {
//     //this.props.navigation.popToTop();
//     setValue(USER_DATA, '')
//     sharedInstance.cancelAllNotifications();
//     const resetAction = StackActions.reset({
//       index: 0,
//       key: null,
//       actions: [NavigationActions.navigate({ routeName: 'Startup_' })],
//     });
//     this.props.navigation.dispatch(resetAction);
//   }

//   // TabNavigator = require('../../navigation/TapNavigator');

//     /* RENDER VIEW */
//     render() {
//       var x = 1, name = 'hello world'

//       console.log("Empty View Render")
//       console.log("param passed:" + this.props.navigation.state.params.show);
//         return (
//             <View style={{ flex: 1, backgroundColor: 'clear', flexDirection: 'column'}}>
//                 {this.props.navigation.state.params.show && <TabNavigator />}

//                 {/* <DstATopComposition
//                   style={{ backgroundColor: 'red' }}
//                   resizeCanvasTo={'dstImage'}
//                   dstImage={
//                     <Image
//                       style={{ width: 420, height: 100 }}
//                       source={{ uri: 'https://una.im/CSSgram/img/cacti.jpg' }}
//                       resizeMode={'cover'}
//                     />
//                   }
//                   srcImage={
//                     <TextImage
//                       fontName={'Roboto'}
//                       text={'basic mask'}
//                       fontSize={20}
//                     />
//                   }
//                 /> */}
//             </View>
            
//         );
//       }
// }

// export default EmptyView;
