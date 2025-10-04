import { StyleSheet, Dimensions,Platform } from 'react-native';
const { width, height } = Dimensions.get('window');
import Globals from "../utilities/globals";
import { normalize } from '../helpers/NormalizeSize';
import { getDeviceInfo, isWithSafeArea } from '../utilities/deviceInfo';
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundContainer: {
    // backgroundColor: 'green',
    position: 'absolute',
    width: width,
    height: height,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  top_logo_img: {
    padding: 90,
  },
  bottom_logo_img: {
    position: 'absolute',
    width: '100%',
    height: 35,
    top: (height - 80),
  },
});