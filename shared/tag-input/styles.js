import {StyleSheet} from 'react-native';
import {height, width} from 'react-native-dimension';
import {AppColors} from '../../utilities/colors';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width(5),
    marginBottom: height(2),
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    color: AppColors.grey,
    fontSize: width(5),
    fontFamily: 'Roboto-Bold',
    paddingRight: width(2),
  },
  icon: {
    height: width(7),
    width: width(7),
  },
  input: {
    width: width(45),
    backgroundColor: AppColors.grey10,
    textAlign: 'right',
    height: height(6),
    fontSize: height(2),
    color: AppColors.grey,
    paddingHorizontal: width(2),
  },
  value: {
    fontSize: height(2),
    color: AppColors.grey,
  },
  dropDown: {
    width: width(45),
    backgroundColor: AppColors.grey10,
    textAlign: 'center',
    height: height(6),
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: width(2),
  },
  body: {
    width: width(30),
    height: height(5),
  },
  hint: {
    color: AppColors.grey,
    fontSize: width(3.8),
    fontFamily: 'Roboto-Bold',
  },
});
export default styles;
