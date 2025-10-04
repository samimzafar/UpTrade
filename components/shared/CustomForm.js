// import React, { Component } from 'react';
// import PropTypes from 'prop-types';
// import { View, Dimensions,Text,TouchableOpacity,Image, StyleSheet } from 'react-native';

// import { CommonStyle_, SignInStyle_ } from "../../styles";
// import { TextField_, DateInput_, PhoneField_, Button_ } from '.';

// const { width, height } = Dimensions.get('window');
// const ELEMENT_WIDTH = width - 30;


// // create a component
// export class CustomForm extends Component {
//   render() {
// 		const {onPress,title,description} = this.props;
//     return (
      
//       <View style={SignInStyle_.innerContainer}>

//       <TextField_
//         label={strings('sign_up.first_name_label')}
//         autoCorrect={false}
//         // text={this.state.firstName}
//         isValid={this.state.isFirstNameValid}
//         errMessage={this.state.firstNameErr}
//         // refers='1'
//         onSubmitEditing={() => this.last_name.refs.last_name.focus()}
//         returnKeyType="next"
//         onChangeText={(e) => this.setState({ firstName: e })}
//         maxLength={OTHER_LIMIT}
//       />
//       <TextField_
//         label={strings('sign_up.last_name_label')}
//         autoCorrect={false}
//         // text={this.state.lastName}
//         isValid={this.state.isLastNameValid}
//         errMessage={this.state.lastNameErr}
//         ref={ref => this.last_name = ref}
//         refers='last_name'
//         returnKeyType="next"
//         onSubmitEditing={() => this.mobile_phone.refs.mobile_phone.focus()}
//         onChangeText={(e) => this.setState({ lastName: e })}
//         maxLength={OTHER_LIMIT}
//       />
//       <DateInput_
//         label={strings('sign_up.dob_label')}
//         date={this.state.dob}
//         // value={this.state.birthday}
//         isValid={this.state.isDOBValid}
//         errMessage={this.state.dobErr}
//         maxDate={this.state.currentDate}
//         onDateChange={(e) => {
//           // console.log(e)
//           this.setState({ dob: e });
//         }
//         }
//         placeholder={strings('sign_up.dob_label')}
//       />
//       <PhoneField_
//         label={strings('sign_up.phone_label')}
//         onChangeText={(e) => this.setState({ mobile_phone: e })}
//         autoCorrect={false}
//         text={this.state.mobile_phone}
//         ref={ref => this.mobile_phone = ref}
//         refers='mobile_phone'
//         returnKeyType="next"
//         onSubmitEditing={() => this.email.refs.email.focus()}
//         isValid={this.state.isPhoneEmpty}
//         errMessage={this.state.phoneErr}
//         keyboardType="numeric"
//         maxLength={PHONE_LIMIT} />
//       {/* <TextField_
//         label={strings('sign_up.phone_label')}
//         onChangeText={(e) => this.setState({ mobile_phone: e })}
//         autoCorrect={false}
//         text={this.state.mobile_phone}
//         ref={ref => this.mobile_phone = ref}
//         refers='mobile_phone'
//         returnKeyType="next"
//         onSubmitEditing={() => this.email.refs.email.focus()}
//         isValid={this.state.isPhoneEmpty}
//         errMessage={this.state.phoneErr}
//         keyboardType="numeric"
//         maxLength={PHONE_LIMIT}
//       /> */}
//       <TextField_
//         label={strings('sign_in.email_label')}
//         onChangeText={(e) => this.setState({ email: e })}
//         autoCorrect={false}
//         text={this.state.email}
//         ref={ref => this.email = ref}
//         refers='email'
//         returnKeyType="next"
//         onSubmitEditing={() => this.password.refs.password.focus()}
//         isValid={this.state.isEmailValid}
//         errMessage={this.state.emailErr}
//         keyboardType="email-address"
//         maxLength={OTHER_LIMIT}
//       />
//       <Text style={SignUpStyle_.passwordInstruction}>
//         {strings('sign_up.password_instruction')}
//       </Text>
//       <TextField_
//         label={strings('sign_in.password_label')}
//         autoCorrect={false}
//         secureTextEntry={true}
//         text={this.state.pwd}
//         isValid={this.state.isPasswordValid}
//         ref={ref => this.password = ref}
//         refers='password'
//         returnKeyType="next"
//         onSubmitEditing={() => this.cpassword.refs.cpassword.focus()}
//         errMessage={this.state.pwdErr}
//         // onChangeText={(e) => this.setState({ pwd: e, pwdErr: '', isPasswordEmpty: false, isBothPasswordSame: false })}
//         onChangeText={(e) => this.setState({ pwd: e, pwdErr: '' })}
//         maxLength={OTHER_LIMIT}
//       />
//       <TextField_
//         label={strings('sign_up.confirm_password_label')}
//         autoCorrect={false}
//         ref={ref => this.cpassword = ref}
//         refers='cpassword'
//         // returnKeyType="next"
//         // onSubmitEditing={() => this.cpassword.refs.cpasswrod.focus()}
//         returnKeyType={"done"}
//         onSubmitEditing={() => { }}
//         text={this.state.confirmPwd}
//         isValid={this.state.isPasswordValid}
//         errMessage={this.state.confirmPwdErr}
//         secureTextEntry={true}
//         onChangeText={(e) => this.setState({ confirmPwd: e })}
//         maxLength={OTHER_LIMIT}
//       />
//       <View style={SignUpStyle_.buttonSelectVenue}>
//         <Button_ text={strings('sign_up.venue_button')}
//           onPress={() => this.selectVenueBtnTapped()} />
//       </View>
//     </View>
//     );
//   }
// }


// CustomForm.propTypes = {
//   onPress: PropTypes.func,
//   title: PropTypes.string.isRequired,
//   description: PropTypes.string.isRequired,
// };

// //make this component available to the app
// export default CustomForm;