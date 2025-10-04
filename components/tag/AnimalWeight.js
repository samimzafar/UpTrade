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

import {TextFieldAnimal_} from '../../components/shared/index';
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
import {animal_weight} from '../../utilities/images';
import {widthPercentageToDP} from 'react-native-responsive-screen';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;

export class AnimalWeight extends Component {
  constructor(props) {
    super(props);
    this.weightRef = React.createRef();

    this.state = {
      loading: false,
      weight: '',
      isWeightValid: true,
      weightErrorMsg: '',
      maxLimmit: 5,
    };
  }

  componentDidMount() {
    this.performAction(this.props);
  }
  performAction(props) {
    console.log('call from get');

    this.setState({
      selectedText: props.onEditItem.goat_pic,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      this.setState({weight: props.onEditItem.goat_weight});
      this.performActionss(props.onEditItem.goat_weight);
    }
  }
  componentWillReceiveProps(nextProps) {
    // this.weightRef.current.focus();

    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(source) {
    //this.buttonPressed(this.state.avatarSource);
    this.onChangeWeight(source);
  }
  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, number) {}

  onChangeWeight(weight) {
    // console.log("Lenght -> "+weight)

    // if(weight.length == 3 ){
    //   weight = weight.concat(".") ;
    //   console.log("Lenght -> "+weight)

    //   console.log("Lenght -> "+weight.length)
    //   this.setState({ weight: weight });
    //   console.log("Lenghtasdsa -> "+this.state.weight)

    // }
    this.setState({weight: weight});
    this.props.onSelectWeight(weight, animal_weight);
  }

  _CalculateValue(value) {
    if ((value * 100.0).toFixed(3) < value * 100.0) {
      return (value * 100.0).toFixed(3);
    }
    return value * 100.0;
  }
  onSubmitEditing() {}
  render() {
    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/*  */}

          <Text
            style={[
              tagAnimal_.labelText,
              {
                paddingTop: normalize(30),
                fontFamily: 'Roboto-Bold',
                paddingHorizontal: widthPercentageToDP(5),
              },
            ]}>
            {strings('tag_animal.weight_title')}
          </Text>
          <View style={{backgroundColor: 'transparent'}}>
            <Image
              style={tagAnimal_.animalWeightPic}
              resizeMode="contain"
              source={animal_weight}
            />
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 10,
              backgroundColor: 'transparent',
            }}>
            <TextFieldAnimal_
              backgroundStyle={{height: 100, backgroundColor: 'transparent'}}
              label={strings('tag_animal.weight_title')}
              errMessage={this.state.weightErrorMsg}
              autoCapitalize={'words'}
              isValid={this.state.isWeightValid}
              keyboardType="numeric"
              onChangeText={weight => this.onChangeWeight(weight)}
              icon={require('../../assets/images/animal_tag/kg_icon.png')}
              onSubmitEditing={weight => this.onSubmitEditing()}
              value={this.state.weight}
              maxLength={5}
              //  refers={this.weightRef}
            />
          </View>
        </ScrollView>
      </View>

      // </View>
    );
  }
}

export default AnimalWeight;
