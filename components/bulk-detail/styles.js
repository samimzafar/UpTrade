import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {normalize} from '../../helpers/NormalizeSize';
import {AppColors} from '../../utilities/colors';
import {height, totalSize, width} from 'react-native-dimension';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: AppColors.white, alignItems: 'center'},
  valueText: {
    color: 'black',
    fontFamily: 'Roboto-Medium',
    fontSize: totalSize(2),
    marginStart: 9,
    color: AppColors.grey,
    fontWeight: '400',
    maxWidth: widthPercentageToDP(70),
  },
  farmerDetailContainer: {
    width: widthPercentageToDP(92),
    backgroundColor: AppColors.lightGrey,
    borderRadius: widthPercentageToDP(1.6),
    marginTop: heightPercentageToDP(3),
    paddingHorizontal: widthPercentageToDP(4.5),
    paddingTop: heightPercentageToDP(2),
    paddingBottom: heightPercentageToDP(1),
    marginBottom: heightPercentageToDP(0.6),
  },
  lotDetailTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: widthPercentageToDP(92),
    marginTop: heightPercentageToDP(0.8),
  },
  lotContainer: {
    width: widthPercentageToDP(92),
    backgroundColor: AppColors.lightGrey,
    borderRadius: widthPercentageToDP(1.6),
    paddingHorizontal: widthPercentageToDP(4.5),
    paddingVertical: heightPercentageToDP(1),
    marginBottom: heightPercentageToDP(2),
  },
  farmerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: widthPercentageToDP(60),
    marginLeft: widthPercentageToDP(1.4),
    marginBottom: heightPercentageToDP(0.4),
  },
  farmerDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btn: {
    marginVertical: heightPercentageToDP(2),
    paddingVertical: heightPercentageToDP(1),
    backgroundColor: '#F4AF4A',
    borderRadius: normalize(25),
    marginHorizontal: widthPercentageToDP(2),
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: AppColors.white,
    fontSize: totalSize(2.5),
  },
  amountLabel: {
    fontSize: totalSize(2.4),
    fontFamily: 'Roboto-Medium',
    color: AppColors.grey,
  },
  amount: {
    fontSize: totalSize(2.4),
    fontFamily: 'Roboto-Bold',
    color: AppColors.grey,
  },

  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: heightPercentageToDP(1),
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: height(1.2),
    borderBottomWidth: width(0.2),
    borderColor: '#E2E2E2',
    paddingBottom: height(0.9),
  },
  categoryIcon: {
    width: totalSize(4),
    height: totalSize(4),
    marginRight: width(1),
  },
  categoryTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: totalSize(1.9),
    marginLeft: width(1.2),
    fontFamily: 'Roboto-Medium',
    color: AppColors.grey,
  },
  total: {
    fontSize: totalSize(2),
    fontFamily: 'Roboto-Bold',
    color: AppColors.grey,
  },
  priceLabel: {
    fontSize: totalSize(1.9),
    fontFamily: 'Roboto-Medium',
    color: AppColors.grey,
  },
  price: {
    fontSize: totalSize(2),
    fontFamily: 'Roboto-Bold',
    color: AppColors.grey,
  },
  minus: {
    fontSize: totalSize(3),
    fontFamily: 'Roboto-Bold',
    marginLeft: width(2.5),
    color: AppColors.grey,
  },
  requiredAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: width(0.2),
    borderColor: '#B3B3B3',
  },
  profitBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: width(1),
    paddingVertical: height(0.6),
    borderRadius: width(1),
  },
  percentageText: {
    fontSize: totalSize(1.6),
    color: AppColors.white,
    fontFamily: 'Roboto-Medium',
    marginRight: width(1),
  },
  differneceContaienr: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: width(5.4),
    marginTop: height(1),
  },
  advanceContianer: {
    backgroundColor: AppColors.orange,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: width(4),
    paddingRight: width(6),
    paddingVertical: height(1),
    borderRadius: width(2),
    marginBottom: height(3),
  },
});
export default styles;
