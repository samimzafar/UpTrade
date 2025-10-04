import {StyleSheet} from 'react-native';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {normalize} from '../../helpers/NormalizeSize';
import {AppColors} from '../../utilities/colors';
import {totalSize} from 'react-native-dimension';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: AppColors.white},
  titleText: {
    color: AppColors.grey,
    fontFamily: 'Roboto-Bold',
    fontSize: totalSize(3),
    textAlign: 'center',
    marginTop: heightPercentageToDP(1),
    paddingVertical: heightPercentageToDP(1.5),
  },
  label: {
    color: AppColors.grey,
    fontSize: widthPercentageToDP(5),
    fontFamily: 'Roboto-Bold',
    paddingRight: widthPercentageToDP(2),
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPercentageToDP(5),
    marginBottom: heightPercentageToDP(2),
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: widthPercentageToDP(45),
  },
  healthIcon: {
    height: totalSize(6),
    width: totalSize(6),
  },
  cameraDetail: {
    alignItems: 'center',
    justifyContent: 'center',
    width: widthPercentageToDP(45),
    paddingVertical: heightPercentageToDP(3),
    backgroundColor: AppColors.white,
    elevation: 5,
    borderRadius: widthPercentageToDP(2),
    alignSelf: 'center',
    overflow: 'hidden',
  },
  castTitle: {
    fontSize: totalSize(4),
    color: 'black',
    fontFamily: 'Roboto-Bold',
    alignSelf: 'center',
    marginBottom: heightPercentageToDP(2),
  },
  tagTitle: {
    fontSize: totalSize(2.3),
    color: 'black',
    fontFamily: 'Roboto-Medium',
    alignSelf: 'center',
    marginBottom: heightPercentageToDP(3),
  },
  checkButton: {
    width: widthPercentageToDP(90),
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: heightPercentageToDP(1.3),
    borderRadius: widthPercentageToDP(10),
    marginBottom: heightPercentageToDP(3),
  },
  tickIcon: {
    width: totalSize(2.5),
    height: totalSize(2.5),
  },
  icon: {
    height: widthPercentageToDP(7),
    width: widthPercentageToDP(7),
    tintColor: AppColors.orange,
  },
});
export default styles;
