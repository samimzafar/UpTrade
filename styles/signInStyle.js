import { StyleSheet, Dimensions, Platform } from 'react-native';
import Globals from "../utilities/globals";
import { normalize } from '../helpers/NormalizeSize';
import { isWithSafeArea } from '../utilities/deviceInfo';

const { width, height } = Dimensions.get('window');
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;
let deviceWidth = width - 100;

export default StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'white',
  },
  headerLine: {
    borderBottomColor: '#b3b3b3',
    borderBottomWidth: 1,
    marginTop: 40
  },
  headerBox: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 54,
  },
  headerImage: {
    width: normalize(200),
    height: normalize(58.67),
    justifyContent: 'center',
    
  },


});