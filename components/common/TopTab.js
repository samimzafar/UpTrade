import {StyleSheet, Image, View, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {useState} from 'react';

const TopTab = () => {
  const [active, setActive] = useState('farmer');
  const onFarmerTabPress = () => {
    setActive('farmer');
  };
  const onLotTabPress = () => {
    setActive('lot');
  };
  return (
    <View
      style={{
        shadowColor: '##0000001A',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.5,
        shadowRadius: 2,
        elevation: 10, // changed to a greater value
        flexDirection: 'row',
        borderRadius: 2,
        borderColor: '#E0E0E0',
        borderWidth: 1.5,
        height: heightPercentageToDP(6),
        width: widthPercentageToDP(100),
        alignSelf: 'center',
        alignItems: 'center',
        zIndex: 99, // added zIndex
        backgroundColor: 'white', // added a background color
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          onPress={onLotTabPress}
          style={{
            width: widthPercentageToDP(50),
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: active == 'lot' ? '#FDE1D7' : 'white',
            height: heightPercentageToDP(6),
          }}>
          <Image
            source={require('../../assets/images/bulk/bulkList.png')}
            style={{tintColor: active == 'lot' ? '#F76A38' : '#B3B3B3'}}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onFarmerTabPress}
          style={{
            width: widthPercentageToDP(50),
            alignItems: 'center',
            justifyContent: 'center',
            height: heightPercentageToDP(6),
            backgroundColor: active == 'farmer' ? '#FDE1D7' : 'white',
          }}>
          <Image
            source={require('../../assets/images/bulk/farmer.png')}
            style={{tintColor: active == 'farmer' ? '#F76A38' : '#B3B3B3'}}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TopTab;

const styles = StyleSheet.create({});
