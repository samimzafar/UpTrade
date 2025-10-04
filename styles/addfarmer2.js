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
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scroll: {
    justifyContent: 'center',
  },
  numberView: {
    flex: 1,
    justifyContent: 'center',
    padding: 0,
    flexDirection: 'row',
    height: 350,
    marginBottom: 20

  },
  inputView: {
    height: 100,
    flex: 3,
    padding: 10,
    paddingTop: 30,
  },
  decimalParentView: {
    flex: 1,
    height: 145,
    marginLeft:10,
    marginRight:10,
    justifyContent: 'center',
    marginTop: 20, 
  },
  decimalView: {
    flex: 4,
    justifyContent: 'center',
    alignItems:'center',
    backgroundColor: '#EEEEEE', 
    flexDirection: 'row',
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
    alignSelf: 'center'
  },
  text: {
    padding: 20,
    fontSize: 18,
    color: '#2699FB'
  },
  textAge: {
    fontSize: 18,
    color: 'black',
    marginLeft: 10
  },
  button: {
    height: 36,
    backgroundColor: '#2699FB',
    borderColor: '#2699FB',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    alignSelf: 'stretch',
    justifyContent: 'center'
  },

  btn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageStyle: { 
    resizeMode: 'contain' ,
    margin:10
  },

  buttons: {
    fontSize: 30,
    flexDirection: 'row',
    flex: 60
  },
  btnText: {
    color: 'black',
    justifyContent: 'center',
    fontSize: 30,
  },

  imageView: {
    height: 66,
    backgroundColor: '#2699FB',
    borderColor: '#2699FB',
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center'
  },
  calenderView: {
    flexDirection: 'row',
    justifyContent: 'center'

  }

});