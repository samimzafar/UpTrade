import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import ImageLoad from 'react-native-image-placeholder';
import {Icons} from '../assets/images';

export default function Avatar({
  source,
  size = 130,
  avatarStyle,
  containerStyle = {},
}) {
  const styles = StyleSheet.create({
    containerStyle: {
      height: size,
      width: size,
      overflow: 'hidden',
      borderRadius: size / 2,
    },
    imageContainer: {
      height: size,
      width: size,
      borderRadius: size / 2,
    },
  });
  return (
    <View style={[styles.containerStyle, containerStyle]}>
      <ImageLoad
        source={source ?? Icons.user}
        style={[styles.imageContainer, avatarStyle ?? {}]}
      />
    </View>
  );
}
