import {StyleSheet} from 'react-native';
import {height, totalSize, width} from 'react-native-dimension';
import {AppColors} from '../../utilities/colors';

const styles = StyleSheet.create({
  modalContainer: {
    alignSelf: 'center',
    bottom: height(1),
    position: 'absolute',
  },
  buttonContainer: {
    borderRadius: width(4),
    backgroundColor: AppColors.white,
    width: width(85),
    height: height(15),
    justifyContent: 'space-evenly',
  },
  button: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
  },

  cancelBtn: {
    marginTop: height(1.5),
    alignSelf: 'center',
    width: width(85),
    height: height(6),
    justifyContent: 'center',
    borderRadius: width(4),
    backgroundColor: 'white',
    alignItems: 'center',
  },
  btnText: {
    textAlign: 'center',
    fontSize: height(2),
    color: AppColors.black,
  },
  line: {
    width: '100%',
    alignSelf: 'center',
    backgroundColor: 'black',
    height: 0.3,
  },
  text: {
    fontSize: totalSize(1.6),
    color: 'black',
  },
  cancelText: {
    fontSize: totalSize(1.6),
    color: AppColors.grey,
  },
});
export default styles;
