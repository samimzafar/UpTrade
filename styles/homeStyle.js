import {StyleSheet, Dimensions, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
import {getDeviceInfo, isWithSafeArea} from '../utilities/deviceInfo';
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;
let deviceWidth = width - 100;
var color = '#EA5184';

export default StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    marginBottom: 25,
  },
  navTitleImage: {
    width: normalize(200),
    height: normalize(30),
  },
  navBtn: {
    marginTop: normalize(0),
    marginLeft: normalize(7),
    marginRight: normalize(10),
  },
  navCart: {
    marginRight: 12,
    marginLeft: 16,
  },
  navImage: {
    width: normalize(30),
    height: normalize(27),
    marginRight: normalize(-8),
    alignSelf: 'center',
  },

  navImageBack: {
    width: normalize(20),
    height: normalize(20),
    marginRight: normalize(-8),
    alignSelf: 'center',
  },
  headerStyle: {
    backgroundColor: '#E25A2A',
  },
  headerTitleStyle: {
    color: 'white',
    alignSelf: 'center',
  },
  flatList: {
    height: height - normalize(201),
    width: width,
    backgroundColor: 'white',
  },
  flatListView: {
    width: width,
    justifyContent: 'center',
  },
  flatListContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flatListInerViewContiner: {
    flex: 1,
    alignItems: 'center',
  },
  flatListInerView: {
    flex: 1,
    alignItems: 'center',
  },
  flatListSeprator: {
    height: 0.5,
    backgroundColor: 'gray',
    marginTop: 10,
  },
  labelText: {
    color: '#2699fb',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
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
    textAlign: 'center',
    backgroundColor: 'white',
    padding: normalize(20),
  },
  farmerTextNotFound: {
    color: '#E25A2A',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    textAlign: 'center',
    backgroundColor: 'white',
    padding: normalize(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 200,
  },
  versionText: {
    color: 'black',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,
    bottom: 30,
    textAlign: 'center',
    backgroundColor: 'white',
  },
  farmerNameText: {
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
    borderRadius: normalize(150 / 2),
    overflow: 'hidden',
    justifyContent: 'center',
  },
  gradientButtonText: {
    color: '#D41B1B',
    textAlign: 'center',
    fontSize: normalize(12),
    fontFamily: 'Roboto-Bold',
    alignItems: 'center',
    justifyContent: 'center',
  },
  remainingAmountHeader: {
    flexDirection: 'row',
    // padding: 13,
    justifyContent: 'center',
  },
  remainingAmountGradient: {
    flex: 1,
    borderRadius: 6,
    marginTop: normalize(30),
  },
  remainingAmountContainer: {
    marginTop: normalize(30),
  },
});
