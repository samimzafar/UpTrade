// import React, { Component } from 'react';
// import PropTypes from 'prop-types';
// import { View, Dimensions, Text, TouchableOpacity, Image, StyleSheet, Platform } from 'react-native';

// import { CommonStyle_, SignInStyle_ } from "../../styles";
// import { getDeviceInfo, isWithSafeArea } from '../../utilities/deviceInfo';
// import { normalize } from '../../helpers/NormalizeSize';
// import { isRTL } from '../../locales/i18n';

// const { width, height } = Dimensions.get('window');
// const ELEMENT_WIDTH = width - 30;


// // create a component
// export class CustomHeader extends Component {
//   render() {
//     const { onPress, title, description, hideBack } = this.props;
//     return (
//       <View // style = {{position: 'absolute',}}
//       >
//         <Image
//           style={{ width: width, height: Platform.OS === 'ios' ? (Platform.isPad ? normalize(188): normalize(170)) : (normalize(188)) }}
//           resizeMode='cover' source={require('../../assets/images/backdrop.png')} />

//         <View style={CommonStyle_.headerMainView} >
//           <View style={[CommonStyle_.headerContainer, { height: hideBack ? normalize(140) : null }]}>
//             {!hideBack &&
//               <View
//                 style={CommonStyle_.headerBackButtonView}>
//                 <TouchableOpacity
//                   style={CommonStyle_.headerBackButton}
//                   onPress={() => onPress()}>
//                   <Image 
//                   resizeMode='contain' 
//                   source={isRTL() ? require('../../assets/images/back_btn_rtl.png') :
//                     Platform.isPad ? require('../../assets/images/back_btn_large.png') :require('../../assets/images/back_btn.png')} />
//                 </TouchableOpacity>
//               </View>
//             }
//             <Text style={hideBack ? CommonStyle_.headerTitleWithoutBtn : CommonStyle_.headerTitle}>{title}</Text>
//             <Text style={CommonStyle_.headerDescription}>
//               {description}
//             </Text>
//           </View>
//         </View>
//       </View>
//     );
//   }
// }


// CustomHeader.propTypes = {
//   hideBack: PropTypes.bool,
//   onPress: PropTypes.func,
//   title: PropTypes.string.isRequired,
//   description: PropTypes.string.isRequired,
// };

// //make this component available to the app
// export default CustomHeader;