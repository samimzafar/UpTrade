import {StyleSheet, Dimensions, Platform} from 'react-native';
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
import {isWithSafeArea} from '../utilities/deviceInfo';

const {width, height} = Dimensions.get('window');
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;
let deviceWidth = width - 100;

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'transparent',
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
    alignSelf: 'center',
  },
  button: {
    height: 36,
    backgroundColor: '#2699FB',
    borderColor: '#2699FB',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  buttonImage: {
    // height: 100,
    // borderRadius: 8,
    marginBottom: 30,
    marginTop: 30,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: 150,
    height: 150,
    borderRadius: 150 / 2,
    overflow: 'hidden',
    // borderColor: 'black',
    // borderWidth: 2,
  },
  avatar: {
    width: normalize(150),
    height: normalize(150),
    borderRadius: 150 / 2,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  camera: {
    width: normalize(80),
    height: normalize(80),
    justifyContent: 'center',
  },
});
