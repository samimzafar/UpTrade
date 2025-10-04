import React, {Component} from 'react';
import {CommonActions, StackActions} from '@react-navigation/native';
import {AddFarmerStyle_, CommonStyle_} from '../../styles/index';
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

import {Button_} from '../shared/index';
import {useHeaderHeight} from '@react-navigation/elements';
import {AddFarmerStyle2_} from '../../styles/index';
import {tagAnimal_} from '../../styles/index';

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

import {
  gender_cast_icon,
  gender_herm_icon,
  gender_female_icon,
  gender_male_icon,
  chechmark,
} from '../../utilities/images';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;

export class AnimalGender extends Component {
  state = {
    selectedText: '',
    editItem: '',
  };
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    this.performAction(this.props);
  }
  performAction(props) {
    this.setState({
      selectedText: props.onEditItem.goat_gender,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      this.setState({selectedText: props.onEditItem.goat_gender});
      this.performActionss(props.onEditItem.goat_gender);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(genderVal) {
    if (genderVal == 'male') {
      this.buttonPressed(genderVal, gender_male_icon);
    } else if (genderVal == 'female') {
      this.buttonPressed(genderVal, gender_female_icon);
    } else if (genderVal == 'cast') {
      this.buttonPressed(genderVal, gender_cast_icon);
    } else {
      this.buttonPressed(genderVal, gender_herm_icon);
    }
  }

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    this.setState({selectedText: text});
    this.props.onselectGender(text, icon);
  }

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  render() {
    //console.log('render: ' + this.props.type);
    // this.updateParentState(this.state.data);

    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        {/* <ScrollView showsVerticalScrollIndicator={false}> */}
        <View
          style={{
            paddingHorizontal: widthPercentageToDP(5),
            paddingVertical: heightPercentageToDP(2),
          }}>
          <Text style={{...tagAnimal_.labelText, fontFamily: 'Roboto-Bold'}}>
            {strings('tag_animal.gender_title')}
          </Text>
        </View>

        <View style={{flex: 1}}>
          <View style={tagAnimal_.animalTypeOuterBox}>
            <View
              style={{
                ...tagAnimal_.animalTypeInerBox,
                justifyContent: 'space-between',
                paddingHorizontal: widthPercentageToDP(5),
              }}>
              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity
                  onPress={() => this.buttonPressed('male', gender_male_icon)}>
                  {this.state.selectedText == 'male' ? (
                    <Image
                      style={tagAnimal_.checkmarkerStyle}
                      resizeMode="contain"
                      source={chechmark}
                    />
                  ) : null}
                  <Image
                    resizeMode="contain"
                    source={gender_male_icon}
                    style={{borderRadius: 5}}
                  />
                  <Text style={CommonStyle_.genderText}>
                    {strings('tag_animal.gender_male_title')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity
                  onPress={() =>
                    this.buttonPressed('female', gender_female_icon)
                  }>
                  {this.state.selectedText == 'female' ? (
                    <Image
                      style={tagAnimal_.checkmarkerStyle}
                      resizeMode="contain"
                      source={chechmark}
                    />
                  ) : null}
                  <Image
                    resizeMode="contain"
                    source={gender_female_icon}
                    style={{borderRadius: 5}}
                  />
                  <Text style={CommonStyle_.genderText}>
                    {strings('tag_animal.gender_female_title')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View
              style={{
                ...tagAnimal_.animalTypeInerBox,
                justifyContent: 'space-between',
                marginTop: heightPercentageToDP(4),
                paddingHorizontal: widthPercentageToDP(5),
              }}>
              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity
                  onPress={() => this.buttonPressed('cast', gender_cast_icon)}>
                  {this.state.selectedText == 'cast' ? (
                    <Image
                      style={tagAnimal_.checkmarkerStyle}
                      resizeMode="contain"
                      source={chechmark}
                    />
                  ) : null}
                  <Image
                    resizeMode="contain"
                    source={gender_cast_icon}
                    style={{borderRadius: 5}}
                  />
                  <Text style={CommonStyle_.genderText}>
                    {strings('tag_animal.gender_cast_title')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={tagAnimal_.animalTypePic}>
                <TouchableOpacity
                  onPress={() => this.buttonPressed('herm', gender_herm_icon)}>
                  {this.state.selectedText == 'herm' ? (
                    <Image
                      style={tagAnimal_.checkmarkerStyle}
                      resizeMode="contain"
                      source={chechmark}
                    />
                  ) : null}
                  <Image
                    resizeMode="contain"
                    source={gender_herm_icon}
                    style={{borderRadius: 5}}
                  />
                  <Text style={CommonStyle_.genderText}>
                    {strings('tag_animal.gender_herm_title')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        {/* </ScrollView> */}
      </View>
    );
  }
}

export default AnimalGender;
