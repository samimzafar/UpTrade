// import React from 'react';
// import { Alert, MaskedViewIOS, Text, View, Image, TouchableOpacity, Dimensions, Platform } from 'react-native';
// import PropTypes from 'prop-types';
// import { normalize } from '../../helpers/NormalizeSize';
// const { width, height } = Dimensions.get("window");

// export default class MaskedText extends React.Component {
//   render() {
//     const { title, onPress, index, fontSize, isNavTitle, touchDisabled } = this.props;
//     return (
//       // Determines shape of the mask
//       <MaskedViewIOS
//         style={{
//           flex: 1, flexDirection: 'row', height: normalize(50),
//           // width: isNavTitle ? normalize(width - 40) : '100%',
//           width: width,
//           paddingStart: normalize(60),
//           paddingEnd: normalize(60)
//         }}
//         maskElement={
//           <View style={{
//             // Transparent background because mask is based off alpha channel.
//             backgroundColor: 'transparent',
//             flex: 1,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}>
//             <Text style={{
//               color: 'black',
//               fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
//               fontSize: isNavTitle ? normalize(16) : normalize(18),
//               textTransform: 'uppercase',
//               fontFamily: Platform.OS === 'ios' ? 'Hurme Geometric Sans 4' : 'HurmeGeometricSans4 Bold',
//             }}>
//               {title}
//             </Text>
//           </View>
//         }
//       >
//         { /* Shows behind the mask, you can put anything here, such as an image */}


//         <TouchableOpacity
//           onPress={() => {
//             onPress(title, index)
//           }}
//           disabled={touchDisabled}>
//           <Image
//             style={{ flex: 1, width: Platform.isPad ? width : width }}
//             resizeMode='cover'
//             source={require('../../assets/images/backdrop.png')} />
//         </TouchableOpacity>
//         {/* <View style={{ flex: 1, height: '100%', backgroundColor: '#324376' }} />
//         <View style={{ flex: 1, height: '100%', backgroundColor: '#F5DD90' }} />
//         <View style={{ flex: 1, height: '100%', backgroundColor: '#F76C5E' }} /> */}
//       </MaskedViewIOS>
//     );
//   }
// }

// MaskedText.propTypes = {
//   title: PropTypes.string.isRequired,
//   onPress: PropTypes.func,
//   index: PropTypes.number,
//   fontSize: PropTypes.number,
//   isNavTitle: PropTypes.bool,
//   touchDisabled: PropTypes.bool
// }