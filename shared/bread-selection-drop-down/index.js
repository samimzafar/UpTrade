import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {FlatList, Image, Text, TouchableOpacity, View} from 'react-native';
import {height} from 'react-native-dimension';
import Modal from 'react-native-modal';
import {IMAGE_BASE_URL} from '../../utilities/constants';
import {chechmark} from '../../utilities/images';
import styles from './styles';

const BreedSelectionDropDown = (
  {title = '', data = [], selected = null, onSelection, showShowAge = false},
  ref,
) => {
  const [isVisible, setVisible] = useState(false);
  useImperativeHandle(ref, () => ({
    show: function () {
      setVisible(true);
    },
    hide: function () {
      setVisible(false);
    },
  }));
  const onClose = () => setVisible(false);
  return (
    <Modal
      isVisible={isVisible}
      style={styles.modalContainer}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}
      onBackButtonPress={onClose}
      onBackdropPress={onClose}
      backdropOpacity={0.2}
      onClose={() => setVisible(false)}>
      <View style={[styles.modalInnerContainer, styles.mainContainer]}>
        <Text style={styles.title}>{title}</Text>
        {/* <CustomText>{title}</CustomText> */}
        <FlatList
          data={data}
          numColumns={2}
          showsVerticalScrollIndicator
          style={styles.keyboardStyle}
          columnWrapperStyle={styles.columnWrapperStyle}
          ItemSeparatorComponent={() => <View style={{marginTop: height(1)}} />}
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                style={styles.viewStyle}
                onPress={() => {
                  onSelection(item?.breed_urdu);
                  setVisible(false);
                }}>
                <Image
                  source={{uri: `${IMAGE_BASE_URL}${item?.image}`}}
                  style={styles.image}
                  resizeMode="contain"
                />
                {selected == item.breed_urdu && (
                  <Image source={chechmark} style={styles.check} />
                )}

                <View style={styles.row}>
                  <Text style={styles.name}>{item.breed_urdu}</Text>
                </View>
              </TouchableOpacity>
            );
          }}
          keyExtractor={index => index.toString()}
          onEndReachedThreshold={0.5}
        />
      </View>
    </Modal>
  );
};
export default forwardRef(BreedSelectionDropDown);
