import {StyleSheet, Dimensions, Platform} from 'react-native';
const {width, height} = Dimensions.get('window');
import Globals from '../utilities/globals';
import {normalize} from '../helpers/NormalizeSize';
export default StyleSheet.create({
  addAnimalButton: {
    marginTop: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    // flex: 1
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    marginStart: normalize(20),
    marginEnd: normalize(20),
  },
  titleContainer: {
    justifyContent: 'center',
  },
  checkoutTitle: {
    alignContent: 'center',
    marginTop: 10,
    marginBottom: 10,
    fontSize: normalize(28),
    marginLeft: 30,
    color: '#000',
  },
  checkoutText: {
    alignContent: 'center',
    marginTop: 10,
    marginBottom: 15,
    fontSize: normalize(25),
    color: '#E25A2A',
    fontWeight: 'bold',
  },
  profileImageView: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  avatar: {
    marginTop: 10,
    width: normalize(120),
    height: normalize(128),
    borderRadius: normalize(6),
    overflow: 'hidden',
    justifyContent: 'center',
  },
  goatAvatar: {
    width: normalize(100),
    height: normalize(120),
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
  listItemName: {
    color: 'black',
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(16),
    marginStart: 9,
    color: '#707070',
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
    width: normalize(25),
    height: normalize(25),
  },
  cashRemainingIcon: {
    width: normalize(30),
    height: normalize(30),
    marginStart: 20,
  },
  addFarmerFooter: {
    width: normalize(50),
    height: normalize(50),
  },
  addFarmerFooterIcon: {
    width: normalize(30),
    height: normalize(30),
  },
  flatListView: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    marginBottom: normalize(10),
  },
  listDivider: {
    height: 1,
    width: '100%',
    backgroundColor: '#707070',
    marginTop: 15,
    marginBottom: 15,
  },
  remainingAmountContainer: {
    marginTop: 25,
  },
  imageIconStyle: {
    height: normalize(16),
    width: normalize(24),
  },
});
