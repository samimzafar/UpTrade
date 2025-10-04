// import React from 'react';
// import { Alert, MaskedViewIOS, Text, View, Image, TouchableOpacity, Dimensions,Platform } from 'react-native';
// import PropTypes from 'prop-types';
// import { normalize } from '../../helpers/NormalizeSize';
// import { DstATopComposition, TextImage } from 'react-native-image-filter-kit'

// const { width, height } = Dimensions.get("window");

// export default class MaskedTextAndroid extends React.Component {
//   render() {
//       var fontWeight_ = (Platform.OS === 'ios' ? 'bold' : 'normal');
//       var fontName_ = (Platform.OS === 'ios' ? 'Hurme Geometric Sans 4' : 'HurmeGeometricSans4 Bold');
//       const { title, onPress, index, fontSize, isNavTitle, touchDisabled } = this.props;
//     return (
//       // Determines shape of the mask
//     //   <MaskedViewIOS
//     //     style={{
//     //       flex: 1, flexDirection: 'row', height: normalize(50),
//     //       // width: isNavTitle ? normalize(width - 40) : '100%',
//     //       paddingStart: normalize(60),
//     //       paddingEnd: normalize(60)
//     //     }}
//     //     maskElement={
//     //       <View style={{
//     //         // Transparent background because mask is based off alpha channel.
//     //         backgroundColor: 'transparent',
//     //         flex: 1,
//     //         justifyContent: 'center',
//     //         alignItems: 'center',
//     //       }}>
//     //         <Text style={{
//     //           color: 'black',
//     //           fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
//     //           fontSize: isNavTitle ? normalize(16) : normalize(18),
//     //           textTransform: 'uppercase',
//     //           fontFamily: Platform.OS === 'ios' ? 'Hurme Geometric Sans 4' : 'HurmeGeometricSans4 Bold',
//     //         }}>
//     //           {title}
//     //         </Text>
//     //       </View>
//     //     }
//     //   >
//         // { /* Shows behind the mask, you can put anything here, such as an image */}


//         <TouchableOpacity
//           onPress={() => {
//             onPress(title, index)
//           }}
//           disabled={touchDisabled}>
//             <DstATopComposition
//             style={{ backgroundColor: 'transparent', height: isNavTitle ? 20:50, width:  width, 
//             justifyContent: 'center',alignItems: 'center' }}
//             // resizeCanvasTo={'dstImage'}
//             dstImage={
//             <Image
//                 style={{ backgroundColor: 'transparent', height: 50, width:  width}}
//                 source={require('../../assets/images/backdrop1.jpg')}
//                 resizeMode={'contain'}
//             />
//             }
//             srcImage={
//             <TextImage
//                 fontWeight={fontWeight_}
//                 fontName={fontName_}
//                 text={title}
//                 fontSize={isNavTitle ? fontSize-8 : fontSize}
//             />
//             }
//         />
//           {/* <Image
//             style={{ flex: 1, backgroundColor: '#000' }}
//             resizeMode='cover'
//             source={require('../../assets/images/backdrop.png')} /> */}
//         </TouchableOpacity>
//     //   </MaskedViewIOS>
//     );
//   }
// }

// MaskedTextAndroid.propTypes = {
//   title: PropTypes.string.isRequired,
//   onPress: PropTypes.func,
//   index: PropTypes.number,
//   fontSize: PropTypes.number,
//   isNavTitle: PropTypes.bool,
//   touchDisabled: PropTypes.bool
// }