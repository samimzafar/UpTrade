import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';

const DropDownMenu = ({
  isVisible = false,
  onClose = () => {},
  onPressFirstBtn,
  onPressSecondBtn = () => {},
  firstBtnText = '',
  secondBtnText = '',
}) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      animationIn="fadeInUpBig"
      animationInTiming={1000}>
      <View style={styles.modalContainer}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.button}
            onPress={onPressFirstBtn}>
            <Text style={styles.text}>{firstBtnText}</Text>
          </TouchableOpacity>

          <View style={styles.line} />
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.button}
            onPress={onPressSecondBtn}>
            <Text style={styles.text}>{secondBtnText}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.cancelBtn}
          onPress={onClose}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};
export default DropDownMenu;
