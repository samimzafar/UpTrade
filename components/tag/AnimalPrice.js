import React, { Component } from 'react';
import { CommonActions, StackActions } from '@react-navigation/native';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert, ScrollView,
  TouchableOpacity,
  Keyboard,
  DeviceEventEmitter,
  I18nManager,
  StatusBar,
  FlatList,
  View,
}
  from 'react-native';

import { TextFieldAnimal_ } from '../shared/index';
import { Button_ } from '../shared/index';
import { useHeaderHeight } from '@react-navigation/elements';

import { AddFarmerStyle2_ } from "../../styles/index"
import { tagAnimal_ } from "../../styles/index"
import { SignInStyle_ } from "../../styles/index"


import { strings, isRTL } from '../../locales/i18n';
import { normalize } from '../../helpers/NormalizeSize';
import { setValue } from '../../utilities/storageWrapper';
import { IS_LOGIN, USER_NAME, USER_ID, USER_IMAGE } from '../../utilities/constants';
import { getValue } from '../../utilities/storageWrapper';
import { tag_money_icon } from '../../utilities/images'


const { width, height } = Dimensions.get('window');
const globalHeight = (height - (20 + 140));
let deviceWidth = width - 100;

export class AnimalPrice extends Component {


  constructor(props) {
    super(props)
    this.state = {
      loading: false,
      price: '',
      isPriceValid: true,
      priceErrorMsg: '',

    };

  }

  componentDidMount() {
  }

  componentWillReceiveProps(nextProps) {
  }

  onAuthComplete(props) {

  }

  async _handlePress() {
    Keyboard.dismiss();
  }


  buttonPressed(text, number) {

  }

  onChangePrice(price) {
    this.setState({ price: price });
    this.props.onSelectPrice(price, tag_money_icon);

  }

  onSubmitEditing() {

  }
  render() {


    return (

      <View style={tagAnimal_.animalTypeMainBox}>
        <ScrollView
          showsVerticalScrollIndicator={false}
        >

          {/*  */}
          <Text style={[tagAnimal_.labelText, { paddingTop: normalize(30) }]}>{strings('tag_animal.expected_price_title')}</Text>
          <View style={{ backgroundColor: 'transparent' }}>
            <Image style={tagAnimal_.animalWeightPic}
              resizeMode='contain'
              source={tag_money_icon} />
          </View>
          <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 10,
            backgroundColor: 'transparent'
          }}>
            <TextFieldAnimal_
              backgroundStyle={{ height: 100, backgroundColor: 'transparent' }}
              label={strings('tag_animal.price_title')}
              errMessage={this.state.priceErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isPriceValid}
              keyboardType='numeric'
              onChangeText={price => this.onChangePrice(price)}
              icon={require('../../assets/images/animal_tag/tag_PKR.png')}
              onSubmitEditing={price => this.onSubmitEditing()}
              value={this.state.price}
              maxLength={6}

            />
            {/* 
              <Text style={tagAnimal_.labelText}>{strings('tag_animal.estimated_price_title')}</Text>
              <Text style={tagAnimal_.expecytedPriceValueText }>7800 PKR</Text> */}



          </View>




        </ScrollView>
      </View>

      // </View>


    );
  }
}

export default AnimalPrice;