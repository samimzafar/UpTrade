import React, {Component, forwardRef} from 'react';
import PropTypes from 'prop-types';
import {
  TouchableOpacity,
  Image,
  Dimensions,
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';
import Globals from '../../utilities/globals';
import {CommonStyle_} from '../../styles';
import {strings, isRTL} from '../../locales/i18n';
import {setValue, getValue} from '../../utilities/storageWrapper';
import {normalize} from '../../helpers/NormalizeSize';

const {width, height} = Dimensions.get('window');
const ELEMENT_WIDTH = width - 40;
const ELEMENT_WIDTH1 = width - 80;

class CustomInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      height: 0,
    };
  }
  render() {
    var text = '';
    const {
      label,
      icon,
      errMessage,
      isShortWidth,
      autoCapitalize,
      placeholder,
      returnKeyType,
      keyboardType,
      value,
      refers,
      autoCorrect,
      secureTextEntry,
      numberOfLines,
      backgroundStyle,
      iconStyle,
      multiline,
      onSubmitEditing,
      onChangeText,
      isValid,
      maxLength,
      selectTextOnFocus,
      editable,
      textStyle,
      titleStyle,
      isError,
      onBlur,
      location,
      onLocationPress,
    } = this.props;
    // console.log('Img Width: ' + icon.naturalWidth)

    return (
      // <TouchableOpacity style={CommonStyle_.button}
      // onPress={() => onPress()}
      // >
      //  <Text style={CommonStyle_.buttonText}>{text}</Text>
      // </TouchableOpacity>
      <View
        ref={this.props.ref}
        style={[
          backgroundStyle,
          {
            backgroundColor: 'transparent',
            width: ELEMENT_WIDTH1,
            justifyContent: 'center',
          },
        ]}>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            backgroundColor: 'transparent',
            marginTop: 0,
          }}>
          {/* {location && ( */}
          <Image
            source={icon}
            style={{
              marginTop: normalize(24),
              height: normalize(27),
            }}
            resizeMode="contain"
          />
          {/* )} */}

          <Text
            style={[
              isValid
                ? CommonStyle_.inputFieldLabel
                : CommonStyle_.inputFieldLabelError,
              {flex: 80, paddingHorizontal: normalize(10)},
              titleStyle,
            ]}>
            {label}
          </Text>
          <TouchableOpacity disabled={!location} onPress={onLocationPress}>
            <Image
              source={
                location
                  ? require('../../assets/images/locationicon.png')
                  : null
              }
              style={{
                marginTop: normalize(24),
                height: normalize(27),
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        {!location && (
          <TextInput
            maxLength={maxLength}
            style={[
              isValid ? CommonStyle_.inputField : CommonStyle_.inputFieldError,
              textStyle,
              {height: this.state.height},
              isError
                ? {
                    borderColor: 'red',
                    borderWidth: 1,
                  }
                : maxLength == 13 || maxLength == 11
                ? {
                    borderColor:
                      value.length == maxLength
                        ? 'green'
                        : Globals.COLOR.INPUTBORDER,
                    borderWidth: value.length == maxLength ? 1 : 0.5,
                  }
                : {
                    borderColor:
                      value.length > 0 ? 'green' : Globals.COLOR.INPUTBORDER,
                    borderWidth: value.length > 0 ? 1 : 0.5,

                    // flex: 1,
                    // justifyContent: 'center',
                    // alignItems: 'center',
                    // // alignSelf: "center",
                    // paddingVertical: normalize(14),
                    // borderRadius: 2,
                  },
            ]}
            //  style={CommonStyle_.searchinputField}

            onContentSizeChange={e =>
              this.setState({height: e.nativeEvent.contentSize.height})
            }
            autoCapitalize={autoCapitalize}
            placeholder={placeholder}
            errMessage={errMessage}
            placeholderTextColor="gray"
            autoCorrect={autoCorrect}
            multiline={multiline}
            secureTextEntry={secureTextEntry}
            returnKeyType={returnKeyType}
            onSubmitEditing={e => onSubmitEditing(e)}
            keyboardType={keyboardType}
            value={value}
            ref={refers}
            numberOfLines={numberOfLines}
            editable={editable}
            selectTextOnFocus={selectTextOnFocus}
            clearButtonMode="never"
            onChangeText={text => onChangeText(text)}
            onBlur={() => onBlur && onBlur()}
          />
        )}

        {!isValid && (
          <Text style={CommonStyle_.inputFieldMsgError}>{errMessage}</Text>
        )}
      </View>
    );
  }
}

CustomInput.propTypes = {
  label: PropTypes.string.isRequired,
  errMessage: PropTypes.string,
  autoCapitalize: PropTypes.string,
  placeholder: PropTypes.string,
  returnKeyType: PropTypes.string,
  keyboardType: PropTypes.string,
  value: PropTypes.string,
  refers: PropTypes.string,
  autoCorrect: PropTypes.bool,
  isShortWidth: PropTypes.bool,
  isValid: PropTypes.bool,
  secureTextEntry: PropTypes.bool,
  onSubmitEditing: PropTypes.func,
  onChangeText: PropTypes.func,
  maxLength: PropTypes.number,
  editable: PropTypes.bool,
  selectTextOnFocus: PropTypes.bool,
  icon: PropTypes.number,
  multiline: PropTypes.bool,
  numberOfLines: PropTypes.number,
  textStyle: PropTypes.object,
  titleStyle: PropTypes.object,
  backgroundStyle: PropTypes.object,
  iconStyle: PropTypes.object,

  // ref: PropTypes.func
};

const defaultStyles = StyleSheet.create({
  viewContainer: {
    alignSelf: 'stretch',
  },
  chevronContainer: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 15,
  },
  chevron: {
    width: 15,
    height: 15,
    backgroundColor: 'transparent',
    borderTopWidth: 1.5,
    borderTopColor: '#D0D4DB',
    borderRightWidth: 1.5,
    borderRightColor: '#D0D4DB',
  },
  chevronUp: {
    transform: [{translateY: 17}, {rotate: '-45deg'}],
  },
  chevronDown: {
    transform: [{translateY: 8}, {rotate: '135deg'}],
  },
  chevronActive: {
    borderTopColor: '#007AFE',
    borderRightColor: '#007AFE',
  },
  icon: {
    position: 'absolute',
    backgroundColor: 'transparent',
    borderTopWidth: 10,
    borderTopColor: 'gray',
    borderRightWidth: 10,
    borderRightColor: 'transparent',
    borderLeftWidth: 10,
    borderLeftColor: 'transparent',
    width: 0,
    height: 0,
    top: 20,
    right: 10,
  },
  modalViewTop: {
    flex: 1,
  },
  modalViewMiddle: {
    height: 44,
    zIndex: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#EFF1F2',
    borderTopWidth: 0.5,
    borderTopColor: '#919498',
  },
  modalViewBottom: {
    height: 215,
    justifyContent: 'center',
    backgroundColor: '#D0D4DB',
  },
  done: {
    color: '#007AFE',
    fontWeight: 'bold',
    padding: 10,
    fontSize: 18,
  },
  underline: {
    borderTopWidth: 1,
    borderTopColor: '#888988',
    marginHorizontal: 4,
  },
  headlessAndroidPicker: {
    position: 'absolute',
    top: 0,
    width: 1000,
    height: 1000,
    color: 'transparent',
  },
});

export default CustomInput;

// class CustomInput extends Component {
//     render() {
//       return (
//         <div ref={this.props.innerRef}>
//           Div has a ref
//         </div>
//       )
//     }
//   }

// export default React.forwardRef((props, ref) => (
//   <CustomInput innerRef={ref} {...props} />
// ));
