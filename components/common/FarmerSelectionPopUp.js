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
const FarmerSelectionPopUp = props => {
  return (
    <Modal
      style={styles.mainContainer}
      onRequestClose={props.hideShowModal}
      visible={props.modalVisible}
      //isVisible={true}
      backdropOpacity={0.3}
      transparent={true}
      onBackButtonPress={props.hideShowModal}
      onBackdropPress={props.hideShowModal}
      animationType="fadeIn">
      <View style={styles.mainContainerBox}>
        <View
          style={{
            ...styles.bottomContainer,
            backgroundColor: '#fff',
          }}>
          <TouchableOpacity style={styles.btn} onPress={props.onNewKissanPress}>
            <Text style={styles.btnText}>نیا کسان</Text>
          </TouchableOpacity>
          <View style={{height: heightPercentageToDP(3)}} />
          <TouchableOpacity
            style={styles.btn}
            onPress={props.onExistingKissanPress}>
            <Text style={styles.btnText}>موجودہ کسان</Text>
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
    justifyContent: 'center',
  },
  mainContainerBox: {
    alignSelf: 'center',
    width: '80%',
  },
  InfoText: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: widthPercentageToDP(10),
  },
  bottomContainer: {
    borderRadius: 7,
    paddingVertical: heightPercentageToDP(4),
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
});

export default FarmerSelectionPopUp;
