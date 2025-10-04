import {StyleSheet, Dimensions, Platform} from 'react-native';
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
import {isWithSafeArea} from '../utilities/deviceInfo';
import {isRTL} from '../locales/i18n';
// import { normal } from 'react-native-image-filter-kit';

const {width, height} = Dimensions.get('window');
// const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH = width - 80;

const IPAD_ELEMENT_WIDTH = width - 100;

export default StyleSheet.create({
  container: {
    backgroundColor: '#E25A2A',
    width: width,
    height:
      Platform.OS == 'ios'
        ? isWithSafeArea
          ? normalize(80)
          : normalize(72)
        : normalize(72),
    flex: 1,
    flexDirection: 'row',
  },
  backImage: {
    flex: 20,
    marginTop:
      Platform.OS == 'ios'
        ? isWithSafeArea
          ? normalize(35)
          : normalize(0)
        : normalize(0),
    backgroundColor: '#E25A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTextContainer: {
    flex: 60,
    marginTop:
      Platform.OS == 'ios'
        ? isWithSafeArea
          ? normalize(35)
          : normalize(10)
        : normalize(10),
    backgroundColor: '#E25A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: 'white',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(25),
    backgroundColor: '#E25A2A',
  },
  logout: {
    flex: 20,
    backgroundColor: '#E25A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ImageStyle: {
    backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    padding: 10,
    marginTop: 5,
    marginRight: 10,
    margin: 5,
    height: normalize(24),
    width: normalize(24),
    resizeMode: 'stretch',
    alignItems: 'center',
  },
  SectionStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(3),
    borderColor: '#B3B3B3',
    paddingStart: 10,
    height: normalize(45),
  },
  genderText: {
    marginTop: normalize(10),
    textAlign: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    fontSize: normalize(18),
    fontFamily: 'Roboto-Medium',
    color: Globals.COLOR.INPUTLABLE,
  },
  searchinputField: {
    flex: 1,
    // backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    backgroundColor: 'white',

    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    borderRadius: 0,
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(18),
    alignSelf: 'center',
    color: Globals.COLOR.INPUTLABLE,
    borderColor: Globals.COLOR.INPUTBORDER,
    textAlign: isRTL ? 'right' : 'left',
  },
  switchFieldView: {
    marginTop: normalize(10),
    textAlign: isRTL ? 'right' : 'left',
    paddingLeft: 25,
    alignSelf: 'flex-start',
  },
  inputFieldNew: {
    backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    paddingTop: normalize(20),
    borderRadius: 0,
    borderWidth: normalize(1),
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    alignSelf: 'center',
    borderWidth: normalize(1),
    color: Globals.COLOR.INPUTLABLE,
    borderColor: '#D6D6D6',
    textAlign: isRTL ? 'left' : 'left',
  },
  inputField: {
    // backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    backgroundColor: 'white',
    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    paddingTop: normalize(20),
    marginTop: normalize(10),
    borderRadius: 0,
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    alignSelf: 'center',
    borderColor: 'red',
    // borderWidth: normalize(1),
    color: Globals.COLOR.INPUTLABLE,
    // borderColor: Globals.COLOR.INPUTBORDER,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    height: normalize(50),
    textAlign: isRTL ? 'right' : 'left',
  },
  Farmerpicker: {
    marginTop: normalize(15),
    borderRadius: 0,
    borderColor: 'green',
    borderWidth: 1,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    height: normalize(50),
    textAlign: isRTL ? 'right' : 'left',
    // backgroundColor: 'red',
    // backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    backgroundColor: 'white',
  },
  inputField1: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(0),
    paddingRight: normalize(0),
    paddingTop: Platform.OS === 'ios' ? normalize(12) : normalize(8),
    paddingBottom: Platform.OS === 'ios' ? normalize(13) : normalize(9),
    marginTop: normalize(10),
    borderRadius: 0,
    borderWidth: normalize(1),
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    backgroundColor: 'purple',
    color: Globals.COLOR.INPUTLABLE,
    borderColor: Globals.COLOR.INPUTBORDER,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    textAlign: isRTL ? 'right' : 'left',
  },

  phoneOuter: {
    borderRadius: 0,
    borderWidth: normalize(1),
    flexDirection: 'row',
    marginTop: normalize(10),
    // padding: normalize(3),
    borderColor: Globals.COLOR.INPUTLABLE,
  },
  phoneOuterError: {
    borderRadius: 0,
    borderWidth: normalize(1),
    flexDirection: 'row',
    marginTop: normalize(24),
    borderColor: Globals.COLOR.INPUTLABLEERROR,
  },
  phoneField: {
    backgroundColor: Globals.COLOR.TRANSPARENT,
    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    paddingTop: normalize(10),
    paddingBottom: normalize(10),
    marginTop: normalize(5),
    // borderRadius: 0,
    // borderWidth: 1,
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    color: Globals.COLOR.INPUTLABLE,
    // borderColor: Globals.COLOR.INPUTLABLE,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  phoneFieldError: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    paddingTop: normalize(10),
    paddingBottom: normalize(10),
    marginTop: normalize(5),
    // borderRadius: 0,
    // borderWidth: 1,
    fontSize: normalize(16),
    fontFamily: 'Roboto-Regular',
    color: Globals.COLOR.INPUTLABLE,
    // borderColor: Globals.COLOR.INPUTLABLEERROR,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  inputFieldError: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(20),
    paddingRight: normalize(20),
    paddingTop: normalize(10),
    paddingBottom: normalize(10),
    marginTop: normalize(5),
    borderRadius: 0,
    borderWidth: normalize(1),
    fontSize: normalize(16),
    color: Globals.COLOR.INPUTLABLE,
    borderColor: Globals.COLOR.INPUTLABLEERROR,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    textAlign: isRTL ? 'right' : 'left',
  },
  dateField: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(20),
    marginTop: Platform.isPad ? normalize(0) : normalize(10),
    paddingTop: Platform.isPad ? normalize(12) : normalize(2),
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLE,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    height: normalize(44),
  },
  dateFieldError: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(10),
    marginTop: normalize(10),
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLEERROR,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    height: normalize(44),
  },
  picker: {
    backgroundColor: Globals.COLOR.WHITE,
    paddingLeft: normalize(0),
    marginTop: normalize(10),
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLE,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  pickerError: {
    backgroundColor: Globals.COLOR.WHITE,
    // paddingLeft: normalize(10),
    marginTop: normalize(10),
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLEERROR,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  picker1: {
    justifyContent: 'flex-start',
    backgroundColor: Globals.COLOR.WHITE,
    // paddingLeft: normalize(0),
    marginTop: Platform.OS === 'ios' ? normalize(10) : 0,
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLE,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  pickerError1: {
    justifyContent: 'flex-start',
    backgroundColor: Globals.COLOR.WHITE,
    // paddingLeft: normalize(10),
    marginTop: normalize(10),
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.INPUTLABLEERROR,
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  link: {
    textDecorationLine: 'underline',
    color: Globals.COLOR.BLUE,
    fontSize: normalize(16),
    fontFamily: 'Roboto-Regular',
  },
  button: {
    // backgroundColor: 'red',
    // lineHeight: 80,
    // paddingTop: Platform.OS === 'ios' ? normalize(6) : normalize(18),
    // paddingBottom: Platform.OS === 'ios' ? normalize(6) : normalize(18),
    // marginTop: normalize(10),
    // marginBottom: normalize(10),
    height: normalize(56),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',

    // width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  disableButton: {
    // backgroundColor: 'red',
    // lineHeight: 80,
    opacity: 0.5,
    // paddingTop: Platform.OS === 'ios' ? normalize(6) : normalize(18),
    // paddingBottom: Platform.OS === 'ios' ? normalize(6) : normalize(18),
    // marginTop: normalize(20),
    height: normalize(56),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    // width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
  },
  buttonBorder: {
    // backgroundColor: 'red',
    // backgroundColor: Globals.COLOR.YELLOW,
    padding: normalize(15),
    marginTop: normalize(10),
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    borderRadius: 0,
    borderWidth: normalize(1),
    borderColor: Globals.COLOR.YELLOW,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: normalize(20),
    color: 'white',
    textAlign: 'center',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Hurme Geometric Sans 4'
        : 'HurmeGeometricSans4 Bold',
  },
  disableButtonText: {
    opacity: 0.5,
    fontSize: normalize(20),
    color: 'white',
    textAlign: 'center',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Hurme Geometric Sans 4'
        : 'HurmeGeometricSans4 Bold',
  },
  switchFieldLabel: {
    marginTop: normalize(24),
    justifyContent: 'center',
    alignSelf: 'center',
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    fontFamily:
      Platform.OS === 'ios' ? 'Roboto-Medium' : 'HurmeGeometricSans4 Bold',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    textAlign: 'left',
    fontSize: normalize(18),
    color: Globals.COLOR.INPUTLABLE,
  },
  inputFieldLabelNew: {
    justifyContent: 'center',
    alignSelf: 'center',
    // paddingBottom: 0,
    fontFamily:
      Platform.OS === 'ios' ? 'Roboto-Medium' : 'HurmeGeometricSans4 Bold',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    textAlign: 'left',
    fontSize: normalize(18),
    color: Globals.COLOR.INPUTLABLE,
    // backgroundColor:'blue',
  },
  inputFieldLabel: {
    marginTop: normalize(24),
    justifyContent: 'center',
    alignSelf: 'center',
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    // paddingBottom: 0,
    fontFamily:
      Platform.OS === 'ios' ? 'Roboto-Medium' : 'HurmeGeometricSans4 Bold',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    textAlign: 'left',
    fontSize: normalize(18),
    color: Globals.COLOR.INPUTLABLE,
    // backgroundColor:'blue',
  },
  previewLabel: {
    flex: 70,
    margin: normalize(24),
    justifyContent: 'center',
    alignSelf: 'center',
    fontFamily:
      Platform.OS === 'ios' ? 'Roboto-Medium' : 'HurmeGeometricSans4 Bold',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    textAlign: 'left',
    fontSize: normalize(18),
    color: Globals.COLOR.INPUTLABLE,
  },
  previewimage: {
    margin: normalize(24),
    height: normalize(27),
  },
  previewavatar: {
    marginTop: 10,
    width: normalize(150),
    height: normalize(150),
    borderRadius: 150 / 2,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  inputFieldLabelError: {
    marginTop: normalize(24),
    justifyContent: 'center',
    alignSelf: 'center',
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    textAlign: 'left',
    color: Globals.COLOR.INPUTLABLEERROR,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Hurme Geometric Sans 4'
        : 'HurmeGeometricSans4 Bold',
    fontSize: normalize(14),
    backgroundColor: 'transparent',
    // color: Globals.COLOR.INPUTLABLEERROR
  },
  inputFieldMsgError: {
    marginTop: normalize(10),
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    color: Globals.COLOR.INPUTLABLEERROR,
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(14),
    textAlign: 'left',
    backgroundColor: 'transparent',
    // color: Globals.COLOR.INPUTLABLEERROR
  },
  headerContainer: {
    // justifyContent: 'center',
    paddingTop: Platform.isPad ? normalize(15) : normalize(32),
    paddingBottom: Platform.isPad ? normalize(15) : normalize(0),
    position: 'absolute',
    marginLeft: normalize(15),
    width: Platform.isPad ? IPAD_ELEMENT_WIDTH : ELEMENT_WIDTH,
    // backgroundColor: 'pink'
    //alignItems: 'center',
  },
  headerTitleWithoutBtn: {
    paddingTop: Platform.isPad ? normalize(20) : normalize(10),
    fontSize: normalize(20),
    textAlign: 'left',
    marginBottom: normalize(5),
    // backgroundColor: 'red',
    // marginTop: 20,
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    color: Globals.COLOR.WHITE,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Hurme Geometric Sans 4'
        : 'HurmeGeometricSans4 Bold',
  },
  headerTitle: {
    fontSize: normalize(20),
    textAlign: 'left',
    // marginBottom: normalize(5),
    // backgroundColor: 'red',
    marginTop: Platform.isPad ? normalize(10) : 0,
    fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
    color: Globals.COLOR.WHITE,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Hurme Geometric Sans 4'
        : 'HurmeGeometricSans4 Bold',
  },
  headerBackButton: {
    width:
      Platform.OS === 'ios'
        ? Platform.isPad
          ? normalize(40)
          : normalize(30)
        : normalize(40),
    height:
      Platform.OS === 'ios'
        ? Platform.isPad
          ? normalize(40)
          : normalize(30)
        : normalize(40),
    // backgroundColor: 'red',
    marginTop:
      Platform.OS === 'ios'
        ? isWithSafeArea
          ? normalize(25)
          : normalize(0)
        : normalize(0),
  },
  headerBackButtonView: {
    width: Platform.isPad ? normalize(50) : normalize(30),
    height: Platform.isPad ? normalize(50) : normalize(30),
    // backgroundColor: 'blue'
    // alignItems: 'flex-start',
  },
  headerMainView: {
    position: 'absolute',
    height: 200,
    // backgroundColor: 'black'
  },
  headerDescription: {
    textAlign: 'left',
    color: '#FFF',
    alignSelf: 'flex-start',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    lineHeight: normalize(24),
    // backgroundColor: 'green'
    // marginBottom: normalize(10),
  },
  loaderAnimation: {
    width: normalize(100),
    height: normalize(100),
  },
  header: {
    // backgroundColor: 'red',
    // padding: 10,
    flex: 5,
    backgroundColor: Globals.COLOR.BG,
    // backgroundColor: 'red',
    justifyContent: 'center',
    width: width,
    alignItems: 'flex-start',
  },
  loaderDescription: {
    textAlign: 'center',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    marginBottom: normalize(100),
    marginBottom: normalize(10),
  },
  loaderOverlay: {
    position: 'absolute',
    // left: 0,
    // right: 0,
    // top: -40,
    // bottom: 0,
    width: width,
    height: height,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderOverlayIn: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    color: 'black',
    opacity: 0.2,
    backgroundColor: 'black',
    width: width,
    height: height,
  },
  listDivider: {
    height: 1,
    width: '100%',
    backgroundColor: '#EFEFEF',
    marginTop: 10,
    marginBottom: 15,
  },
  headerTitleText: {
    color: 'white',
    fontWeight: '500',
    fontSize: normalize(19),
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: normalize(14),
  },
});
