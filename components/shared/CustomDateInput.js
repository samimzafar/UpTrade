// import React, { Component } from 'react';
// import PropTypes from 'prop-types';
// import DatePicker from 'react-native-datepicker'

// import { TouchableOpacity, Dimensions, View, Text, TextInput, StyleSheet } from 'react-native';
// import Globals from "../../utilities/globals";
// import { CommonStyle_ } from "../../styles";
// import { normalize } from '../../helpers/NormalizeSize';


// const { width, height } = Dimensions.get("window");
// const ELEMENT_WIDTH = width - 40;

// class CustomDateInput extends Component {
//   render() {
//     var text = ''
//     const { date, label, placeholder, isValid, errMessage, onDateChange, maxDate } = this.props;
//     return (
//       <View>
//         <Text
//           style={isValid ?
//             CommonStyle_.inputFieldLabel : CommonStyle_.inputFieldLabelError}>{label}</Text>
//         <DatePicker
//           style={isValid ? CommonStyle_.dateField : CommonStyle_.dateFieldError}
//           showIcon={false}
//           // style={{width: ELEMENT_WIDTH}}
//           date={date}
//           mode="date"
//           placeholder={placeholder}
//           format="YYYY-MM-DD"
//           minDate="1901-01-01"
//           androidMode= 'spinner'
//           maxDate={maxDate}
//           confirmBtnText="Confirm"
//           cancelBtnText="Cancel"
//           customStyles={{
//             confirmBtnText: {
//               color: 'red',
//             },
//             dateText:{
//               color: Globals.COLOR.INPUTLABLE,
//               justifyContent: 'flex-start',
//               fontFamily: 'Roboto-Regular',
//               fontSize: normalize(16),
//             },
//             dateInput: {
//               borderColor: 'white',
//               borderWidth: 0,
//               alignItems: 'flex-start',
//               // color:Globals.COLOR.INPUTLABLE,
//               // fontFamily: 'Roboto-Regular',
//               // fontSize: normalize(26),
//             }
//             // ... You can check the source to find the other keys.
//           }}
//           onDateChange={(text) => onDateChange(text)}
//         />
//         {!isValid && <Text style={CommonStyle_.inputFieldMsgError}>{errMessage}</Text>}
//       </View>
//     );
//   }
// }

// CustomDateInput.propTypes = {
//   value: PropTypes.string,
//   date: PropTypes.string,
//   maxDate: PropTypes.string,
//   errMessage: PropTypes.string,
//   isValid: PropTypes.bool,
//   label: PropTypes.string.isRequired,
//   placeholder: PropTypes.string,
//   onDateChange: PropTypes.func
// };

// export default CustomDateInput;