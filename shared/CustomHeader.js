import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { isWithSafeArea } from '../utilities/deviceInfo';

import {
  View,
  Dimensions,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  I18nManager,
  Platform
} from 'react-native';

import { CommonStyle_ } from '../styles';
// import { getDeviceInfo, isWithSafeArea } from '../../utilities/deviceInfo';
import { normalize } from '../helpers/NormalizeSize';
import { isRTL } from '../locales/i18n';


const { width, height } = Dimensions.get('window');
const ELEMENT_WIDTH = width - 30;


// create a component
export class CustomHeader extends Component {
  render() {
    const { onPress, title, hideBack, hideLogout } = this.props;
    return (
      <View style={CommonStyle_.container}>

        <View
          style={CommonStyle_.backImage}>
          {!hideBack &&
            <TouchableOpacity
              onPress={() => onPress()}>
              <Image
                resizeMode='contain'
                source={(isRTL() || I18nManager.isRTL) ? require('../assets/images/ic_arrowBack.png') :
                  (Platform.isPad ? require('../assets/images/ic_arrowBack.png')
                    : require('../assets/images/ic_arrowBack.png'))} />
            </TouchableOpacity>}
        </View>
        <View
          style={CommonStyle_.headerTextContainer}>
          <Text style={CommonStyle_.headerText}>{title}</Text>
        </View>

        <View
          style={CommonStyle_.logout}>
          {!hideLogout &&
            <TouchableOpacity
              onPress={() => onPress()}>
              <Image
                style={{
                  marginTop: Platform.OS == "ios" ? ((isWithSafeArea() ? normalize(35) : normalize(10))) : normalize(0),
                  width: normalize(30),
                  height: normalize(30)
                }}
                resizeMode='contain'
                source={isRTL() ? require('../assets/images/icon_logout.png') :
                  Platform.isPad ? require('../assets/images/icon_logout.png') : require('../assets/images/icon_logout.png')} />
            </TouchableOpacity>}
        </View>


      </View>
    );
  }
}


CustomHeader.propTypes = {
  hideLogout: PropTypes.bool,
  hideBack: PropTypes.bool,
  onPress: PropTypes.func,
  title: PropTypes.string.isRequired,

};

//make this component available to the app
export default CustomHeader;