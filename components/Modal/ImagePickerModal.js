import React, {FC} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
// import Colors from '../../constants/Colors';
import {
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';
// import Button from '../common/Button';
import Modal from 'react-native-modal';
// interface SurveySubmissionPopUpProps {
//     visible: boolean,
//     hideModal: () => void,
//     modalText: string
// }
const ImagePickerModal = props => {
  return (
    <Modal
      style={styles.mainContainer}
      //   onRequestClose={props.hideShowModal}
      //   visible={props.modalVisible}
      isVisible={true}
      backdropOpacity={0.3}
      transparent={true}
      //   onBackButtonPress={props.hideShowModal}
      //   onBackdropPress={props.hideShowModal}
      animationType="fadeIn">
      <View style={styles.mainContainerBox}>
        <View
          style={{
            ...styles.bottomContainer,
            backgroundColor: '#fff',
          }}>
          <TouchableOpacity
            style={styles.modalButton}
            // onPress={
            //   props.isCameraLaunch == false
            //     ? props.onTakePhotoPress
            //     : () => console.log('oops')
            // }
          >
            <Image
              source={require('../../assets/images/cameraButton.png')}
              style={{
                width: heightPercentageToDP(6),
                height: heightPercentageToDP(6),
              }}
            />
            <Text style={styles.modalButtonText}>Take Photo</Text>
          </TouchableOpacity>
          <View style={{height: heightPercentageToDP(3.5)}} />
          <TouchableOpacity
            style={styles.modalButton}
            // onPress={
            //   props.isCameraLaunch == false
            //     ? props.onChooseFromGalleryPress
            //     : () => console.log('oops')
            // }
          >
            <Image
              style={{
                width: heightPercentageToDP(6),
                height: heightPercentageToDP(6),
              }}
              source={require('../../assets/images/Gallery.png')}
            />
            <Text style={styles.modalButtonText}>Choose from gallery</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  imageStyle: {
    width: widthPercentageToDP(70),
    height: heightPercentageToDP(22),
    alignSelf: 'center',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    margin: -1,
    justifyContent: 'flex-end',
  },
  mainContainerBox: {
    alignSelf: 'center',
    width: '100%',
  },
  InfoText: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: widthPercentageToDP(10),
  },
  bottomContainer: {
    borderRadius: 10,
    paddingVertical: heightPercentageToDP(5),
    minHeight: heightPercentageToDP(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    backgroundColor: '#E79D30',
    width: widthPercentageToDP(70),
    height: heightPercentageToDP(6),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  btnText: {
    color: 'white',
    fontFamily: 'Roboto-Bold',
    fontSize: widthPercentageToDP(4),
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthPercentageToDP(6),
    width: '100%',
  },
  modalButtonText: {
    paddingHorizontal: widthPercentageToDP(4),
    // fontFamily: FontFamily.medium,
    color: '#000',
    fontSize: widthPercentageToDP('3.9%'),
  },
});

export default ImagePickerModal;
