import {StyleSheet} from 'react-native';
import {AppColors} from '../../utilities/colors';
import {height, totalSize, width} from 'react-native-dimension';
import {he} from 'date-fns/locale';

const styles = StyleSheet.create({
  viewStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: width(42),
    marginBottom: height(2),
    overflow: 'hidden',
  },

  modalContainer: {
    justifyContent: 'flex-end',
    padding: 0,
    margin: 0,
  },

  modalInnerContainer: {
    backgroundColor: AppColors.white,
    borderTopRightRadius: width(4),
    borderTopLeftRadius: width(4),
    paddingVertical: height(1),
    alignItems: 'center',
    paddingVertical: height(2),
    maxHeight: height(83),
  },
  title: {
    fontSize: width(5),
    color: AppColors.grey,
    fontFamily: 'Roboto-Medium',
    marginBottom: height(1),
  },
  image: {
    width: totalSize(10),
    height: totalSize(10),
    overflow: 'hidden',
    backgroundColor: AppColors.lightGrey,
  },
  name: {
    fontSize: width(5),
    color: AppColors.grey,
    fontFamily: 'Roboto-Medium',
    marginBottom: height(1),
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
    width: width(90),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: height(0.7),
  },
  check: {
    position: 'absolute',
    top: height(0.6),
    left: width(10),
  },
});
export default styles;
