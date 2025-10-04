import {StyleSheet} from 'react-native';
import {height, totalSize, width} from 'react-native-dimension';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {AppColors} from '../../utilities/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  contentContainerStyle: {
    alignItems: 'center',
    paddingBottom: heightPercentageToDP(8),
  },
  title: {
    fontFamily: 'Roboto-Regular',
    color: AppColors.grey,
    marginTop: heightPercentageToDP(1.5),
    fontSize: totalSize(2.8),
    marginBottom: heightPercentageToDP(1.3),
    marginLeft: widthPercentageToDP(6),
    alignSelf: 'flex-start',
  },
  animalDetailWrapper: {
    backgroundColor: AppColors.lightGrey,
    width: widthPercentageToDP(90),
    borderRadius: widthPercentageToDP(2),
    paddingHorizontal: widthPercentageToDP(2.3),
    paddingVertical: heightPercentageToDP(1),
    alignItems: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  animalDetail: {
    width: widthPercentageToDP(63),
  },
  tagTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: widthPercentageToDP(1),
  },
  tag: {
    fontFamily: 'Roboto-Medium',
    color: AppColors.grey,
    width: widthPercentageToDP(50),
    textAlign: 'left',
    fontSize: totalSize(2),
  },
  icon: {
    width: totalSize(4),
  },
  amountContainer: {
    width: widthPercentageToDP(90),
    backgroundColor: AppColors.orange,
    paddingHorizontal: widthPercentageToDP(3),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: heightPercentageToDP(1),
    borderRadius: widthPercentageToDP(1.3),
    marginVertical: heightPercentageToDP(2),
  },
  amountLabel: {
    color: AppColors.white,
    fontSize: totalSize(1.8),
    fontFamily: 'Roboto-Medium',
  },
  amount: {
    fontFamily: 'Roboto-Bold',
    color: AppColors.white,
    fontSize: totalSize(2),
  },
  rsLabel: {
    color: AppColors.white,
    fontSize: totalSize(1.6),
    fontFamily: 'Roboto-Medium',
  },
  tagTitle: {
    fontFamily: 'Roboto-Regular',
    color: AppColors.grey,
    fontSize: totalSize(2.1),
    marginBottom: heightPercentageToDP(1),
  },
  tagsContainer: {
    width: widthPercentageToDP(100),
    borderBottomWidth: widthPercentageToDP(0.3),
    borderColor: AppColors.grey10,
    paddingVertical: heightPercentageToDP(0.6),
    paddingRight: widthPercentageToDP(5),
    paddingLeft: widthPercentageToDP(4),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagImageContainer: {
    width: totalSize(4),
    height: totalSize(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagIcon: {
    width: totalSize(3),
    height: totalSize(3),
  },
  tagDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    width: widthPercentageToDP(60),
  },
  tagNumber: {
    fontSize: widthPercentageToDP(3.4),
    color: AppColors.blue,
    fontFamily: 'Roboto-Medium',
    marginHorizontal: widthPercentageToDP(2),
    textAlign: 'left',
  },
  plusBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    color: AppColors.grey,
    fontSize: totalSize(1.3),
    marginRight: widthPercentageToDP(1.4),
    width: widthPercentageToDP(20),
  },
  indexText: {
    width: widthPercentageToDP(5),
    textAlign: 'left',
    color: AppColors.grey,
    fontSize: widthPercentageToDP(3),
  },
  pencilIcon: {
    width: totalSize(2.6),
    height: totalSize(2.6),
  },
  penContainer: {
    width: totalSize(3),
    height: totalSize(3),
    backgroundColor: AppColors.lightGrey,
    borderRadius: widthPercentageToDP(100),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },
  emptyText: {
    color: '#9c988e',
    fontSize: width(4),
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height(20),
  },
});
export default styles;
