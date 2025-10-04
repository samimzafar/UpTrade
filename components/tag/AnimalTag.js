import React, {Component} from 'react';
import {CommonActions, StackActions} from '@react-navigation/native';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  DeviceEventEmitter,
  I18nManager,
  StatusBar,
  FlatList,
  View,
} from 'react-native';

import {TextFieldAnimal_} from '../shared/index';
import {Button_} from '../shared/index';
import {useHeaderHeight} from '@react-navigation/elements';

import {AddFarmerStyle2_} from '../../styles/index';
import {tagAnimal_} from '../../styles/index';
import {SignInStyle_} from '../../styles/index';

import {strings, isRTL} from '../../locales/i18n';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
} from '../../utilities/constants';
import {getValue} from '../../utilities/storageWrapper';
import {tag_icon} from '../../utilities/images';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
const timestamp = Date.now();
let deviceWidth = width - 100;

export class AnimalTag extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
      tag: '',
      isTagValid: true,
      tagErrorMsg: '',
    };
  }

  componentDidMount() {
    // var random = Math.random().toString().replace('0.', '');
    // this.setState({
    //   tag : timestamp+random
    // });
    //   this.props.onSelectTag(timestamp +random, tag_icon);
  }

  componentWillReceiveProps(nextProps) {}

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, number) {}

  onChangeTag(tag) {
    this.setState({tag: tag});
    this.props.onSelectTag(tag, tag_icon);
  }

  onSubmitEditing() {}
  render() {
    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/*  */}
          <Text style={[tagAnimal_.labelText, {paddingTop: normalize(30)}]}>
            {strings('tag_animal.tag_title')}
          </Text>
          <View style={{backgroundColor: 'transparent'}}>
            <Image
              style={tagAnimal_.animalWeightPic}
              resizeMode="contain"
              source={tag_icon}
            />
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
            }}>
            <TextFieldAnimal_
              backgroundStyle={{height: 100, backgroundColor: 'transparent'}}
              label={strings('tag_animal.enter_tag_title')}
              errMessage={this.state.tagErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isTagValid}
              keyboardType="numeric"
              onChangeText={tag => this.onChangeTag(tag)}
              icon={require('../../assets/images/animal_tag/tag_number.png')}
              onSubmitEditing={tag => this.onSubmitEditing()}
              value={this.state.tag}
              maxLength={25}
            />

            {/* <TextField_
            textStyle={{backgroundColor: 'transparent'}}
            titleStyle={{backgroundColor: 'green'}}
            iconStyle={{ backgroundColor: 'purple' }}
            backgroundStyle={{ backgroundColor: 'red' }}
            label={'Hello world'}
            icon={require('../../assets/images/icon_user.png')}
            errMessage={this.state.weightErrorMsg}
            autoCapitalize={'words'}
            autoCorrect={true}
            isValid={this.state.isWeightValid}
            keyboardType='numeric'
            onChangeText={weight => this.onChangeWeight(weight)}
            onSubmitEditing={weight => this.onSubmitEditing()}
            value={this.state.weight}
            maxLength={13}
          /> */}
          </View>
        </ScrollView>
      </View>

      // </View>
    );
  }
}

export default AnimalTag;
