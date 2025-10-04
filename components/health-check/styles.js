import {StyleSheet} from 'react-native';
import {totalSize} from 'react-native-dimension';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {normalize} from '../../helpers/NormalizeSize';
import {AppColors} from '../../utilities/colors';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: AppColors.white},
  titleText: {
    color: '#707070',
    fontFamily: 'Roboto-Bold',
    fontSize: normalize(20),
    textAlign: 'center',
    marginTop: heightPercentageToDP(0.5),
    paddingVertical: heightPercentageToDP(1.5),
  },
  healthImage: {
    height: widthPercentageToDP(20),
    width: widthPercentageToDP(20),
  },
  vaccineImage: {
    height: widthPercentageToDP(13),
    width: widthPercentageToDP(13),
    alignSelf: 'center',
    marginTop: heightPercentageToDP(2),
  },
  line: {
    width: '100%',
    height: heightPercentageToDP(0.15),
    backgroundColor: 'red',
    marginTop: heightPercentageToDP(1),
  },
  healthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: heightPercentageToDP(1),
    paddingHorizontal: widthPercentageToDP(5),
  },
  margin: {height: heightPercentageToDP(2)},
  margin2: {height: heightPercentageToDP(2.5)},
  icon: {
    height: totalSize(6),
    width: totalSize(6),
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  healthCheckContainer: {
    paddingHorizontal: widthPercentageToDP(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  healthTitle: {
    flex: 2,
    color: AppColors.grey,
    fontFamily: 'Roboto-Medium',
    fontSize: totalSize(2),
  },
  contentContainerStyle: {paddingBottom: heightPercentageToDP(1)},
  checkButton: {
    width: widthPercentageToDP(90),
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: heightPercentageToDP(1.3),
    borderRadius: widthPercentageToDP(10),
  },
  tickIcon: {
    width: totalSize(2.5),
    height: totalSize(2.5),
  },
  heart: {
    alignSelf: 'center',
    height: totalSize(6),
    width: totalSize(6),
  },
});
export default styles;
