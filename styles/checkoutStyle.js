import {StyleSheet, Dimensions, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
import {isRTL} from '../locales/i18n';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {totalSize} from 'react-native-dimension';
export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    marginStart: normalize(20),
    marginEnd: normalize(20),
  },
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutTitle: {
    fontFamily: 'Roboto-Regular',
    color: '#707070',
    marginTop: 10,
    marginBottom: 10,
    fontSize: normalize(24),
  },
  farmerDetailTitle: {
    fontFamily: 'Roboto-Regular',
    color: '#707070',
    marginBottom: heightPercentageToDP(2),
    fontSize: totalSize(2.8),
  },
  animalDetailTitle: {
    fontFamily: 'Roboto-Regular',
    color: '#707070',
    marginTop: heightPercentageToDP(1),
    fontSize: totalSize(2.8),
    marginBottom: heightPercentageToDP(1),
  },
  checkoutText: {
    alignContent: 'center',
    marginTop: 10,
    marginBottom: 5,
    fontSize: normalize(25),
    color: '#E25A2A',
    fontWeight: 'bold',
  },
  profileImageView: {
    flexDirection: 'row',
  },
  avatar: {
    marginTop: 10,
    width: normalize(95),
    height: normalize(105),
    borderRadius: normalize(6),
    overflow: 'hidden',
    justifyContent: 'center',
  },
  goatAvatar: {
    width: normalize(83),
    height: normalize(81),
    borderRadius: normalize(4),
    overflow: 'hidden',
    justifyContent: 'center',
  },
  farmerNameText: {
    color: 'black',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginStart: 20,
    marginTop: 10,
    textAlign: 'center',
    color: '#E25A2A',
    textAlignVertical: 'bottom',
    fontWeight: 'bold',
  },
  divider: {
    width: 1,
    backgroundColor: '#E25A2A',
    marginEnd: 20,
  },
  tagNumberTitle: {
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(20),
    marginTop: 10,

    textAlign: 'center',
  },
  checkiutCounterContainer: {
    width: 20,
    height: 20,
    borderRadius: 20 / 2,
    backgroundColor: '#1a75ff',
    borderColor: 'black',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
    marginLeft: -10,
  },
  checkoutCounter: {
    color: 'white',
  },
  checkoutEditItem: {
    width: normalize(22),
    height: normalize(22),
  },
  cashRemainingIcon: {
    width: normalize(30),
    height: normalize(30),
    marginStart: 5,
    marginEnd: 10,
  },
  addFarmerFooter: {
    width: normalize(50),
    height: normalize(50),
  },
  addFarmerFooterIcon: {
    width: normalize(30),
    height: normalize(30),
  },
  gradientButtonText: {
    color: '#939393',
    fontSize: 17,
    fontWeight: '600',
  },
  remainingAmountHeader: {
    flexDirection: 'row',
    paddingTop: 9,
    paddingBottom: 9,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  },
  remainingAmountContainer: {
    flex: 1,
    marginTop: normalize(13),
    marginBottom: normalize(20),
    borderColor: '#929292',
    borderWidth: 1,
    borderRadius: 6,
  },
  textInputContainerStyle: {
    flex: 3.5,
    marginStart: 6,
    marginEnd: 6,
    alignItems: 'center',
    alignContent: 'flex-start',
    flexDirection: 'row',

    backgroundColor: Globals.COLOR.INPUTBACKGROUND,
    borderRadius: 3,
    borderWidth: normalize(1),

    color: Globals.COLOR.INPUTLABLE,
    borderColor: '#D6D6D6',
  },
  textinputStyle: {
    fontWeight: '800',

    textAlign: isRTL ? 'left' : 'left',
    fontFamily: 'Roboto-Regular',
    fontSize: normalize(16),
    alignSelf: 'center',
    flex: 1,
    color: '#32CB27',
    height: normalize(50),
    alignItems: 'center',
    alignContent: 'center',
  },
  tagBtn: {
    paddingHorizontal: widthPercentageToDP(3),
    backgroundColor: '#F76A38',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: heightPercentageToDP(1),
    borderRadius: widthPercentageToDP(1),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  addBtnIcon: {
    width: totalSize(2),
    height: totalSize(2),
    marginRight: widthPercentageToDP(1),
  },
  tagBtnIcon: {
    width: totalSize(2),
    height: totalSize(2),
    marginLeft: widthPercentageToDP(1),
  },
});
