import {
    BackHandler,
    View,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    Platform,
    Image,
    Text
} from 'react-native';
import React, { Component } from 'react';
import { normalize } from '../helpers/NormalizeSize';
import { Button_ } from '../components/shared';

const { width, height } = Dimensions.get('window');
export default function Footer(props) {

    return (
        <View style={{
            // marginTop: 10,
            marginBottom: normalize(33),
            // justifyContent: 'center',
            // flex: 1,
            // backgroundColor: 'red',
            height: normalize(50),
            marginStart: normalize(20),
            marginEnd: normalize(20)
        }}>

            {/* <View style={tagAnimal_.animalLine} /> */}

            <Button_ style={{
                // marginTop: 9,
                justifyContent: 'center',
                width: width - 80
            }}
                isEnabled={props.isEnabled}
                isImgBtn={true}
                onPress={() => props.onPress()}
                text=''
                isBorder={true} />
        </View>
    )
}