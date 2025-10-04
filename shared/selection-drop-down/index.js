import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {FlatList, Image, Text, TouchableOpacity, View} from 'react-native';
import {height} from 'react-native-dimension';
import Modal from 'react-native-modal';
import {strings} from '../../locales/i18n';
import {chechmark} from '../../utilities/images';
import styles from './styles';

const SelectionDropDown = (
  {title = '', data = [], selected = null, onSelection, isTranslated = false},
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
        <FlatList
          data={data}
          numColumns={2}
          style={styles.keyboardStyle}
          columnWrapperStyle={styles.columnWrapperStyle}
          ItemSeparatorComponent={() => <View style={{marginTop: height(1)}} />}
          showsVerticalScrollIndicator={false}
          renderItem={({item}) => {
            return (
              <TouchableOpacity
                style={styles.viewStyle}
                onPress={() => {
                  onSelection(item);
                  setVisible(false);
                }}>
                <Image
                  source={item.image}
                  style={styles.image}
                  resizeMode="contain"
                />
                {selected == item.type && (
                  <Image source={chechmark} style={styles.check} />
                )}

                <View style={styles.row}>
                  {item?.name && (
                    <Text style={styles.name}>
                      {isTranslated ? item.name : strings(item.name)}
                    </Text>
                  )}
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
export default forwardRef(SelectionDropDown);
