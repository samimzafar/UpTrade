import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import DropDownMenu from './drop-down-menu';
const imageOptions = {
  quality: 1.0,
  maxWidth: 500,
  maxHeight: 500,
  storageOptions: {
    skipBackup: true,
  },
};
const FilePickerModal = ({onFilesSelected}, ref) => {
  const [isVisible, setVisible] = useState(false);
  useImperativeHandle(ref, () => ({
    show: function () {
      setVisible(true);
    },
    hide: function () {
      setVisible(false);
    },
    cleanTempImages: () => {
      ImagePicker.clean()
        .then(() => {
          console.log('removed all tmp images from tmp directory');
        })
        .catch(console.log);
    },
  }));

  async function openCamera() {
    await launchCamera(imageOptions, response => {
      //  console.log('Response = ', response);

      if (response.didCancel) {
        //console.log('User cancelled image picker');
      } else if (response.error) {
        //console.log('ImagePicker Error: ', response.error);
      } else if (response.customButton) {
        //console.log('User tapped custom button: ', response.customButton);
      } else {
        onFilesSelected(response?.assets[0]);
      }
    });
  }
  async function openGallery() {
    await launchImageLibrary(imageOptions, response => {
      //  console.log('Response = ', response);

      if (response.didCancel) {
        //console.log('User cancelled image picker');
      } else if (response.error) {
        //console.log('ImagePicker Error: ', response.error);
      } else if (response.customButton) {
        //console.log('User tapped custom button: ', response.customButton);
      } else {
        onFilesSelected(response?.assets[0]);
      }
    });
  }
  function openPicker(type = 0) {
    setVisible(false);
    setTimeout(type === 0 ? openCamera : openGallery, 700);
  }
  return (
    <DropDownMenu
      isVisible={isVisible}
      firstBtnText="Take Photo"
      secondBtnText="Choose from Library"
      onPressFirstBtn={() => openPicker(0)}
      onPressSecondBtn={() => openPicker(1)}
      onClose={() => setVisible(false)}
    />
  );
};
export default forwardRef(FilePickerModal);
