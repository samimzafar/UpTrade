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
import {TextFieldAnimal_} from '../shared/index';

import {
  size_1_icon,
  size_2_icon,
  size_3_icon,
  size_4_icon,
  chechmark,
} from '../../utilities/images';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;

export class SelectAnimalAge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      age: '',
      isAgeValid: true,
      ageErrorMsg: '',
      editItem: '',
      selectedText: '',
      data: [
        {
          name: '6 - 12',
          img: require('../../assets/images/teeth/no-teeth.png'),
          count: 0,
        },
        {
          name: '12 - 24',
          img: require('../../assets/images/teeth/2-teeth.png'),
          count: 0,
        },
        {
          name: '24 - 36',
          img: require('../../assets/images/teeth/4-teeth.png'),
          count: 0,
        },
        {
          name: '36 +',
          img: require('../../assets/images/teeth/6-teeth.png'),
          count: 0,
        },
      ],
    };
  }

  componentDidMount() {
    this.performAction(this.props);
  }

  performAction(props) {
    this.setState({
      selectedText: props.onEditItem.goat_age,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      this.setState({selectedText: props.onEditItem.goat_age});
      this.performActionss(props.onEditItem.goat_age);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(genderVal) {
    if (genderVal == '6 - 12') {
      this.buttonPressed(genderVal, this.state.data[0].img);
    } else if (genderVal == '12 - 24') {
      this.buttonPressed(genderVal, this.state.data[1].img);
    } else if (genderVal == '24 - 36') {
      this.buttonPressed(genderVal, this.state.data[2].img);
    } else if (genderVal == '36 +') {
      this.buttonPressed(genderVal, this.state.data[3].img);
    } else {
      this.onChangeAge(genderVal);
    }
  }

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    console.log('text print::' + text);
    console.log('icon print::', icon);

    this.setState({age: ''});
    this.setState({selectedText: text});
    Keyboard.dismiss();
    this.props.onSelectAge(text, icon);
    this.setState({age: text});
  }
  onChangeAge(age) {
    this.setState({selectedText: ''});
    this.setState({age: age});
    this.props.onSelectAge(age, null);
  }

  onSubmitEditing() {}

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  render() {
    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            style={{
              ...tagAnimal_.labelText,
              fontFamily: 'Roboto-Bold',
              paddingHorizontal: widthPercentageToDP(5),
            }}>
            {strings('tag_animal.animal_weight_title')}
          </Text>
          <View style={{height: heightPercentageToDP(3)}} />
          <View style={{height: 400}}>
            <View style={tagAnimal_.animalTypeOuterBox}>
              <View
                style={{
                  ...tagAnimal_.animalTypeInerBox,
                  justifyContent: 'space-between',
                  paddingHorizontal: widthPercentageToDP(5),
                }}>
                <View style={tagAnimal_.animalTypePic}>
                  <TouchableOpacity
                    onPress={() =>
                      this.buttonPressed(
                        this.state.data[0].name,
                        this.state.data[0].img,
                      )
                    }>
                    {this.state.selectedText == this.state.data[0].name ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={this.state.data[0].img}
                    />
                    <View style={tagAnimal_.ageOptionView}>
                      {/* <Image
                        source={require('../../assets/images/noun_Calendar.png')}
                      /> */}
                      <Text style={tagAnimal_.textAge}>
                        {this.state.data[0].name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                <View style={tagAnimal_.animalTypePic}>
                  <TouchableOpacity
                    onPress={() =>
                      this.buttonPressed(
                        this.state.data[1].name,
                        this.state.data[1].img,
                      )
                    }>
                    {this.state.selectedText == this.state.data[1].name ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={this.state.data[1].img}
                    />
                    <View style={tagAnimal_.ageOptionView}>
                      {/* <Image
                        source={require('../../assets/images/noun_Calendar.png')}
                      /> */}
                      <Text style={tagAnimal_.textAge}>
                        {this.state.data[1].name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={{
                  ...tagAnimal_.animalTypeInerBox,
                  justifyContent: 'space-between',
                  paddingHorizontal: widthPercentageToDP(5),
                  marginTop: heightPercentageToDP(2),
                }}>
                <View style={tagAnimal_.animalTypePic}>
                  <TouchableOpacity
                    onPress={() =>
                      this.buttonPressed(
                        this.state.data[2].name,
                        this.state.data[2].img,
                      )
                    }>
                    {this.state.selectedText == this.state.data[2].name ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={this.state.data[2].img}
                    />
                    <View style={tagAnimal_.ageOptionView}>
                      {/* <Image
                        source={require('../../assets/images/noun_Calendar.png')}
                      /> */}
                      <Text style={tagAnimal_.textAge}>
                        {this.state.data[2].name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                <View style={tagAnimal_.animalTypePic}>
                  <TouchableOpacity
                    onPress={() =>
                      this.buttonPressed(
                        this.state.data[3].name,
                        this.state.data[3].img,
                      )
                    }>
                    {this.state.selectedText == this.state.data[3].name ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={this.state.data[3].img}
                    />
                    <View style={tagAnimal_.ageOptionView}>
                      {/* <Image
                        source={require('../../assets/images/noun_Calendar.png')}
                      /> */}
                      <Text style={tagAnimal_.textAge}>
                        {this.state.data[3].name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
              backgroundColor: 'transparent',
            }}>
            {/* <Text>براہ کرم عمر درج کریں (اگر یہ اوپر بیان کردہ انتخاب میں موجود نہیں ہے)</Text> */}
            {/* <TextFieldAnimal_
              backgroundStyle={{ height: 100, backgroundColor: 'transparent' }}
              label={strings('tag_animal.animal_age_subtitle')}
              errMessage={this.state.ageErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isAgeValid}
              keyboardType='numeric'
              onChangeText={age => this.onChangeAge(age)}
              icon={require('../../assets/images/noun_Calendar.png')}
              onSubmitEditing={age => this.onSubmitEditing()}
              value={this.state.age}
              maxLength={25}

            /> */}
          </View>
        </ScrollView>
      </View>
    );
  }
}

export default SelectAnimalAge;
