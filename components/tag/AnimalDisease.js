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
import {TextField_} from '../shared/index';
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
  goat_fever,
  goat_flu,
  goat_poop,
  chechmark,
} from './../../utilities/images';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;
const healthArray = [{}];
export class AnimalDisease extends Component {
  constructor(props) {
    super(props);
    this.state = {
      disease: '',
      isDiseaseValid: true,
      diseaseErrorMsg: '',
      selectedText: '',
      editItem: '',
      diseaseList: [
        {
          id: 0,
          image: goat_flu,
          title: 'نزله',
        },
        {
          id: 1,
          image: goat_fever,
          title: 'بخار',
        },
        {
          id: 2,
          image: goat_poop,
          title: 'پاخانے میں خون کا آنا ',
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
      this.setState({selectedText: props.onEditItem.goat_disease});
      this.performActionss(props.onEditItem.goat_disease);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(genderVal) {
    if (genderVal == 'flu') {
      this.buttonPressed(genderVal, goat_flu);
    } else if (genderVal == 'fever') {
      this.buttonPressed(genderVal, goat_fever);
    } else if (genderVal == 'poop') {
      this.buttonPressed(genderVal, goat_poop);
    } else {
      this.onChangeDisease(genderVal);
    }
  }

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    this.setState({disease: text});
    this.setState({selectedText: text});

    Keyboard.dismiss();
    this.props.onselectDisease(text, icon);
  }
  onChangeDisease(disease) {
    this.setState({selectedText: ''});
    this.setState({disease: disease});
    this.props.onselectDisease(disease, null);
  }

  onSubmitEditing() {}

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  _renderItem(item, index) {
    return (
      <TouchableOpacity
        onPress={() => this.buttonPressed(item?.title, goat_flu)}>
        {this.state.selectedText == item?.title ? (
          <Image
            style={tagAnimal_.checkmarkerStyle}
            resizeMode="contain"
            source={chechmark}
          />
        ) : null}
        <Image resizeMode="contain" source={item?.image} />
      </TouchableOpacity>
    );
  }
  render() {
    //console.log('render: ' + this.props.type);
    // this.updateParentState(this.state.data);

    return (
      <View style={{flex: 1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{}}>
            <Text
              style={{
                ...tagAnimal_.labelText,
                fontFamily: 'Roboto-Bold',
                paddingHorizontal: widthPercentageToDP(4),
              }}>
              {strings('tag_animal.health_title')}
            </Text>

            <View style={{marginTop: heightPercentageToDP(2)}}>
              <FlatList
                data={this.state.diseaseList}
                renderItem={({item, index}) => this._renderItem(item, index)}
                keyExtractor={(item, index) => index.toString()}
                numColumns={2}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  paddingHorizontal: widthPercentageToDP(5),
                  paddingVertical: heightPercentageToDP(2),
                  flexDirection: 'row-reverse',
                }}
              />
              {/* <View style={tagAnimal_.animalTypeOuterBox}>
                <View
                  style={{
                    ...tagAnimal_.animalTypeInerBox,
                    justifyContent: 'space-between',
                    // backgroundColor: 'red',
                    paddingHorizontal: widthPercentageToDP(5),
                  }}>
                  <View style={tagAnimal_.animalTypePic}>
                    <TouchableOpacity
                      onPress={() => this.buttonPressed('نزله', goat_flu)}>
                      {this.state.selectedText == 'نزله' ? (
                        <Image
                          style={tagAnimal_.checkmarkerStyle}
                          resizeMode="contain"
                          source={chechmark}
                        />
                      ) : null}
                      <Image resizeMode="contain" source={goat_flu} />
                    </TouchableOpacity>
                  </View>

                  <View style={tagAnimal_.animalTypePic}>
                    <TouchableOpacity
                      onPress={() => this.buttonPressed('بخار', goat_fever)}>
                      {this.state.selectedText == 'بخار' ? (
                        <Image
                          style={tagAnimal_.checkmarkerStyle}
                          resizeMode="contain"
                          source={chechmark}
                        />
                      ) : null}
                      <Image resizeMode="contain" source={goat_fever} />
                    </TouchableOpacity>
                  </View>
                </View>
                <View
                  style={{
                    // ...tagAnimal_.animalTypeInerBox,
                    // backgroundColor: 'red',
                    // justifyContent: 'space-between',
                    // marginLeft: 15,
                    // flexDirection: 'row',

                    alignSelf: 'flex-end',
                    paddingHorizontal: widthPercentageToDP(5),

                    marginTop: heightPercentageToDP(2),
                  }}>
                  <View
                    style={{
                      ...tagAnimal_.diseaseTypePic,
                      // alignSelf: 'flex-end',
                    }}>
                    <TouchableOpacity
                      onPress={() =>
                        this.buttonPressed('پاخانے میں خون کا آنا ', goat_poop)
                      }>
                      {this.state.selectedText == 'پاخانے میں خون کا آنا ' ? (
                        <Image
                          style={tagAnimal_.checkmarkerStyle}
                          resizeMode="contain"
                          source={chechmark}
                        />
                      ) : null}
                      <Image resizeMode="contain" source={goat_poop} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View> */}
            </View>
          </View>

          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
            }}>
            <TextField_
              label={strings('tag_animal.animal_other_diseese')}
              errMessage={this.state.diseaseErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isDiseaseValid}
              onChangeText={disease => this.onChangeDisease(disease)}
              icon={require('../../assets/images/animal_tag/noun_Health_icon.png')}
              onSubmitEditing={disease => this.onSubmitEditing()}
              value={this.state.disease}
              maxLength={25}
            />
          </View>
        </ScrollView>
      </View>
    );
  }
}

export default AnimalDisease;
