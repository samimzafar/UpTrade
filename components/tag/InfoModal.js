import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {totalSize} from 'react-native-dimension';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {normalize} from '../../helpers/NormalizeSize';
import {strings} from '../../locales/i18n';
import {
  size_1_icon,
  size_2_icon,
  size_3_icon,
  size_4_icon,
} from '../../utilities/images';

const InfoModal = ({selectedCategory}) => {
  console.log('selectedCategory  from Info', selectedCategory);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>جنس</Text>
        <View style={styles.box}>
          <Text style={styles.orangetext}>
            {strings(
              selectedCategory?.gender == 'm'
                ? 'tag_animal.gender_male_title'
                : selectedCategory?.gender == 'f'
                ? 'tag_animal.gender_female_title'
                : selectedCategory?.gender == 'cast'
                ? 'tag_animal.gender_cast_title'
                : selectedCategory?.gender == 'herm'
                ? 'tag_animal.gender_herm_title'
                : 'tag_animal.any',
            )}
          </Text>
          <Image
            source={require('../../assets/images/category_info/ic_goatInfo.png')}
            style={styles.imageStyle}
          />
        </View>
      </View>

      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>دانت</Text>
        <View style={styles.box}>
          <Text style={styles.orangetext}>
            {parseInt(selectedCategory?.min_teeth) === 0
              ? 'کھیرا'
              : parseInt(selectedCategory?.min_teeth) <= 2
              ? 'دوندا'
              : parseInt(selectedCategory?.min_teeth) <= 4
              ? 'چوگا'
              : 'چھگا'}
          </Text>
          <Image
            source={
              parseInt(selectedCategory?.min_teeth) === 0
                ? require('../../assets/images/teeth/no-teeth.png')
                : parseInt(selectedCategory?.min_teeth) <= 2
                ? require('../../assets/images/teeth/2-teeth.png')
                : parseInt(selectedCategory?.min_teeth) <= 4
                ? require('../../assets/images/teeth/4-teeth.png')
                : require('../../assets/images/teeth/6-teeth.png')
            }
            style={styles.imageStyle}
          />
        </View>
      </View>

      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>جسامت</Text>
        <View style={styles.box}>
          <Text style={styles.orangetext}>
            {parseInt(selectedCategory?.min_body_score) === 1
              ? 'کمزور'
              : parseInt(selectedCategory?.min_body_score) === 2
              ? 'درمیانی'
              : parseInt(selectedCategory?.min_body_score) === 3
              ? 'صحت مند'
              : 'موٹا'}
          </Text>

          <Image
            source={
              parseInt(selectedCategory?.min_body_score) === 1
                ? size_1_icon
                : parseInt(selectedCategory?.min_body_score) === 2
                ? size_2_icon
                : parseInt(selectedCategory?.min_body_score) === 3
                ? size_3_icon
                : size_4_icon
            }
            style={styles.imageStyle}
          />
        </View>
      </View>

      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>وزن</Text>
        <View style={styles.boxText}>
          <Text style={styles.grayText}>
            {parseInt(selectedCategory?.min_live_weight)} کلو-{' '}
            {parseInt(selectedCategory?.max_live_weight)} کلو
          </Text>
        </View>
      </View>

      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>جگر کا وزن</Text>
        <View style={styles.boxText}>
          <Text style={styles.grayText}>
            {' '}
            {parseInt(selectedCategory?.min_hot_weight)} کلو-{' '}
            {parseInt(selectedCategory?.max_hot_weight)} کلو
          </Text>
        </View>
      </View>

      <View style={styles.felxRowView}>
        <Text style={styles.blacktext}>پیداوار</Text>
        <View style={styles.boxText}>
          <Text style={styles.grayText}>
            {parseInt(selectedCategory.yield)} کلو
          </Text>
        </View>
      </View>
    </View>
  );
};

export default InfoModal;

const styles = StyleSheet.create({
  felxRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  box: {
    paddingVertical: totalSize(1),
    paddingHorizontal: totalSize(4),
    borderWidth: 1,
    borderColor: '#FDE1D7',
    alignItems: 'center',
    borderRadius: totalSize(0.4),
    marginTop: totalSize(1.5),
    width: widthPercentageToDP(40),
  },
  boxText: {
    paddingVertical: totalSize(1),
    borderWidth: 1,
    borderColor: '#FDE1D7',
    alignItems: 'center',
    borderRadius: totalSize(0.4),
    marginTop: totalSize(1.5),
    width: widthPercentageToDP(40),
  },
  blacktext: {
    color: '#707070',
    // fontWeight: '500',
    fontSize: normalize(18),
    fontFamily: 'Roboto-Regular',
  },
  orangetext: {
    color: '#F76A38',
    // fontWeight: 'bold',

    fontSize: normalize(16),
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
    // fontSize: totalSize(2)
  },
  mainContainer: {
    padding: totalSize(3),
    paddingHorizontal: widthPercentageToDP(10),
    marginTop: totalSize(1),
  },
  imageStyle: {
    height: totalSize(6),
    width: totalSize(6),
  },
  grayText: {
    color: '#707070',
    fontSize: normalize(16),
    fontFamily: 'Roboto-Regular',
  },
});
