import {StyleSheet, Dimensions, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
import {totalSize} from 'react-native-dimension';
import {getDeviceInfo, isWithSafeArea} from '../utilities/deviceInfo';
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;
let deviceWidth = width - 100;
var color = '#EA5184';

export default StyleSheet.create({
  breedItemCount: {
    width: normalize(96),
    height: normalize(35),
    backgroundColor: 'white',
    borderColor: '#E2E2E2',
    borderWidth: 1,
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: normalize(7),
    backgroundColor: '#F9F9F9',
  },
  breedInfoContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(5),
  },
  animalTypeInerBoxBulk: {
    marginBottom: normalize(15),
    borderBottomWidth: 1,
    borderColor: '#E9E9E9',
    paddingBottom: normalize(7),
  },
  labelText: {
    marginTop: normalize(30),
    color: '#707070',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    // marginTop: 20,
    // marginLeft: '5%',
    textAlign: 'left',
  },
  btnPlus: {
    height: normalize(30),
    width: normalize(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  flatListContainer: {marginBottom: '5%', marginTop: '5%'},
  animalBreedTextView: {
    height: normalize(42),
    width: normalize(175),
    borderWidth: 1,
    backgroundColor: '#F9F9F9',
    borderColor: '#FDE1D7',
    alignItems: 'center',
    borderRadius: totalSize(0.4),
    justifyContent: 'center',
  },
  animalBreedText: {
    color: '#F76A38',
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(18),
  },

  animalImageBulk: {
    height: normalize(90),
    width: normalize(90),
    borderRadius: 5,
    // marginRight: normalize(5)
  },
  expecytedPriceValueText: {
    color: '#E25A2A',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    textAlign: 'center',
  },
  healthQuestionText: {
    color: 'black',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 150,
    textAlign: 'center',
  },
  animalTypeMainBox: {
    width: width,
    flex: 1,
    height: height,
    paddingHorizontal: '5%',
    // flexDirection: "column",
    backgroundColor: 'white',
  },
  animalContainer: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  breedCountContainer: {
    marginLeft: normalize(10),
    // flexDirection: 'row'
    // backgroundColor: 'red'
  },
  animalLine: {
    height: 0.5,
    backgroundColor: 'gray',
    marginBottom: 12,
  },
  animalTypeOuterBox: {
    flex: 1,
    flexDirection: 'column',
    //justifyContent: 'center',
  },
  animalTypeInerBox: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  animalTypePic: {
    // margin: 10,
    // marginHorizontal: '5%'
  },
  checkmarkerStyle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
  diseaseTypePic: {
    margin: 10,
    flex: 1,
  },
  labelText_: {
    color: 'white',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  boxes: {
    height: 100,
    marginRight: 20,
    marginLeft: 20,
    backgroundColor: '#fee7d0',
  },
  farmerText: {
    color: '#E25A2A',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  versionText: {
    color: 'black',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  avatar: {
    marginTop: 10,
    width: normalize(150),
    height: normalize(150),
    borderRadius: 150 / 2,
    overflow: 'hidden',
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
    width: normalize(120),
    height: normalize(120),
    position: 'absolute',
    bottom: 20,
    // borderRadius: 130 / 2,
    // overflow: 'hidden',
    // borderColor: 'black',
    // borderWidth: 2
  },
  avatar: {
    width: normalize(300),
    height: normalize(350),
    overflow: 'hidden',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  camera: {
    width: normalize(70),
    height: normalize(70),
    justifyContent: 'center',
  },
  animalPic: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 50,
  },
  animalWeightPic: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: normalize(50),
    marginBottom: normalize(50),
  },
  WeightlabelText: {
    color: 'black',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: normalize(50),
    textAlign: 'center',
  },
  textAge: {
    fontSize: 18,
    color: 'black',
    marginLeft: 10,
  },
  ageOptionView: {
    height: 50,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
  },
});
