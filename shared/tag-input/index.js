import React from 'react';
import {Image, Pressable, Text, TextInput, View} from 'react-native';

import {Icons} from '../../assets/images';
import {
  size_1_icon,
  size_2_icon,
  size_3_icon,
  size_4_icon,
} from '../../utilities/images';
import styles from './styles';

export default function TagInput({
  Icon,
  title = '',
  value,
  onChangeText,
  shouldShowDropDown = false,
  onPress,
  physique = false,
  editable = true,
  hint = null,
}) {
  return (
    <View style={[styles.container]}>
      <View style={styles.labelContainer}>
        <Image source={Icon} resizeMode="contain" style={styles.icon} />
        <Text style={styles.label}>
          {title}
          {hint && <Text style={styles.hint}> {hint}</Text>}
        </Text>
      </View>
      {shouldShowDropDown ? (
        <Pressable style={styles.dropDown} onPress={onPress}>
          {physique ? (
            <Image
              source={
                value === '1'
                  ? size_1_icon
                  : value === '2'
                  ? size_2_icon
                  : value === '3'
                  ? size_3_icon
                  : value === '4'
                  ? size_4_icon
                  : null
              }
              style={styles.body}
            />
          ) : (
            <Text style={styles.value}>{value}</Text>
          )}
          <Image source={Icons.downArrow} />
        </Pressable>
      ) : (
        <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          editable={editable}
          value={value}
          keyboardType="numeric"
        />
      )}
    </View>
  );
}
