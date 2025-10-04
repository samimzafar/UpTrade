import React, {Component} from 'react';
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
import {Picker} from '@react-native-picker/picker';

const {width, height} = Dimensions.get('window');
const ELEMENT_WIDTH = width - 40;
const ELEMENT_WIDTH1 = width - 80;

class CustomDropDown extends Component {
  state = {
    option: '',
    value: '',
  };

  onChamgeinChild(option, value) {
    this.setState({option: option, value: value});
    this.props.onPickerChange(option, value);
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.value != nextProps.value) {
      this.setState({option: nextProps.value});
    }
  }
  componentDidMount() {
    const {value} = this.props;
    this.setState({option: value});
    console.log('didmount -> ' + value);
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
      dataSource,
    } = this.props;
    // console.log('Img Height: ' + value)
    // console.log('Img Width: ' + icon.naturalWidth)
    return (
      // <TouchableOpacity style={CommonStyle_.button}
      // onPress={() => onPress()}
      // >
      //  <Text style={CommonStyle_.buttonText}>{text}</Text>
      // </TouchableOpacity>
      <View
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
          <Image
            source={icon}
            style={{
              marginTop: normalize(24),
              height: normalize(27),
            }}
            resizeMode="contain"
          />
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
        </View>

        <View style={CommonStyle_.Farmerpicker}>
          {/* <Picker
            style={{bottom: 80}}
            mode={'dropdown'}
            selectedValue={this.state.option}
            onValueChange={(option, value) =>
              this.onChamgeinChild(option, value)
            }
            onFocus={() => console.log('I am focused')}>
            <Picker.Item
              label={strings('farmer_registration.village_select')}
              value=""
              key=""
            />
            {dataSource.map((item, key) => (
              <Picker.Item
                label={item.city_name}
                value={item.city_id + '-' + item.city_name}
                key={key}
              />
            ))}
          </Picker> */}

          <Picker
            selectedValue={this.state.option}
            onValueChange={(itemValue, itemIndex) =>
              this.onChamgeinChild(itemValue, itemIndex)
            }
            style={{color: '#000'}}
            dropdownIconColor={'#000'}>
            {dataSource?.map((item, key) => (
              //   <Picker.Item
              //     label={item.city_name}
              //     value={item.city_id + '-' + item.city_name}
              //     key={key}
              //   />
              <Picker.Item
                label={item.city_name}
                value={item.city_id + '-' + item.city_name}
                key={key}
                color="#000"
              />
            ))}
            {/* <Picker.Item label="Java" value="java" />
            <Picker.Item label="JavaScript" value="js" /> */}
          </Picker>
        </View>
      </View>
    );
  }
}

CustomDropDown.propTypes = {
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
  dataSource: PropTypes.array,
  onPickerChange: PropTypes.func,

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

export default CustomDropDown;
