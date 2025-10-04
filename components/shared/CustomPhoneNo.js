// import React, { Component } from 'react';
// import PropTypes from 'prop-types';
// import { TouchableOpacity, Dimensions, View, Text, TextInput, StyleSheet } from 'react-native';
// import Globals from "../../utilities/globals";
// import { CommonStyle_ } from "../../styles";
// import { strings, isRTL } from '../../locales/i18n';
// import { setValue, getValue } from '../../utilities/storageWrapper';
// import { normalize } from '../../helpers/NormalizeSize';


// const { width, height } = Dimensions.get("window");
// const ELEMENT_WIDTH = width - 40;

// class CustomPhoneNo extends Component {
// 	render() {
// 		var text = ''
// 		const { label, errMessage, isShortWidth, autoCapitalize, placeholder, countryCode, returnKeyType, keyboardType, value, refers,
// 			autoCorrect, secureTextEntry, onSubmitEditing, onChangeText, isValid, maxLength } = this.props;

// 		// if (this.props.label == strings('sign_in.email_label')) {
// 		// 	var email = getValue('USER_EMAIL');
// 		// 	console.log("Email: " + email.data);
// 		// }

// 		return (
// 			// <TouchableOpacity style={CommonStyle_.button}
// 			// onPress={() => onPress()}
// 			// >
// 			//  <Text style={CommonStyle_.buttonText}>{text}</Text>
// 			// </TouchableOpacity>
// 			<View style = {{backgroundColor: 'blue'}}>
// 				<Text
// 					style={isValid ?
// 						CommonStyle_.inputFieldLabel : CommonStyle_.inputFieldLabelError}>{label}</Text>
// 				{/* <Text
// 							style={CommonStyle_.inputFieldLabel}>{label}</Text> */}
// 				<View style={isValid ? CommonStyle_.phoneOuter : CommonStyle_.phoneOuterError}>
// 					{/* <View>

// 						<TextInput

// 							style={[CommonStyle_.phoneField, {
// 								width: ELEMENT_WIDTH / 6,
// 								paddingLeft: normalize(20),
// 								paddingRight: 0, textAlign: isRTL() ? 'right' : 'left'
// 							}]}
// 							value={countryCode}
// 							editable={false}
// 							selectTextOnFocus={false}
// 						></TextInput>
// 					</View> */}
// 					<View>

// 						<TextInput
// 							maxLength={maxLength}
// 							// style={isValid ? CommonStyle_.inputField : CommonStyle_.inputFieldError}
// 							style={[CommonStyle_.phoneField, {
// 								width: ELEMENT_WIDTH - normalize(46),
// 								paddingLeft: 0,
// 								paddingRight: normalize(20), textAlign: isRTL() ? 'right' : 'left'
// 							}]}
// 							autoCapitalize={autoCapitalize}
// 							placeholder={placeholder}
// 							placeholderTextColor='gray'
// 							autoCorrect={autoCorrect}
// 							secureTextEntry={secureTextEntry}
// 							returnKeyType={returnKeyType}
// 							onSubmitEditing={(e) => onSubmitEditing(e)}
// 							keyboardType={keyboardType}
// 							value={value}
// 							ref={refers}
// 							clearButtonMode="never"
// 							onChangeText={(text) => onChangeText(text)}
// 						/>
// 					</View>
// 				</View>
// 				{!isValid && <Text style={CommonStyle_.inputFieldMsgError}>{errMessage}</Text>}
// 			</View>
// 		);
// 	}
// }

// CustomPhoneNo.propTypes = {
// 	label: PropTypes.string.isRequired,
// 	errMessage: PropTypes.string,
// 	autoCapitalize: PropTypes.string,
// 	placeholder: PropTypes.string,
// 	returnKeyType: PropTypes.string,
// 	keyboardType: PropTypes.string,
// 	countryCode: PropTypes.string,
// 	value: PropTypes.string,
// 	refers: PropTypes.string,
// 	autoCorrect: PropTypes.bool,
// 	isShortWidth: PropTypes.bool,
// 	isValid: PropTypes.bool,
// 	secureTextEntry: PropTypes.bool,
// 	onSubmitEditing: PropTypes.func,
// 	onChangeText: PropTypes.func,
// 	maxLength: PropTypes.number,
// 	// ref: PropTypes.func
// };

// export default CustomPhoneNo;