import React, {Component} from 'react';
import {
  Dimensions,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {tagAnimal_} from '../../styles/index';

import {strings} from '../../locales/i18n';

import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {
  chechmark,
  size_1_icon,
  size_2_icon,
  size_3_icon,
  size_4_icon,
} from '../../utilities/images';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;

export class SelectAnimalSize extends Component {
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
      selectedText: props.onEditItem.goat_fiziq,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      this.setState({selectedText: props.onEditItem.goat_fiziq});
      this.performActionss(props.onEditItem.goat_fiziq);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(genderVal) {
    if (genderVal == '1') {
      this.buttonPressed(genderVal, size_1_icon);
    } else if (genderVal == '2') {
      this.buttonPressed(genderVal, size_2_icon);
    } else if (genderVal == '3') {
      this.buttonPressed(genderVal, size_3_icon);
    } else {
      this.buttonPressed(genderVal, size_4_icon);
    }
  }

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    this.setState({selectedText: text});
    this.props.onSelectSize(text, icon);
  }

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  render() {
    //console.log('render: ' + this.props.type);
    // this.updateParentState(this.state.data);

    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            style={{
              ...tagAnimal_.labelText,
              fontFamily: 'Roboto-Bold',
              paddingHorizontal: widthPercentageToDP(5),
            }}>
            {strings('tag_animal.physique_title')}
          </Text>
          <View style={{height: heightPercentageToDP(3)}} />
          <View style={{height: 400}}>
            <View style={tagAnimal_.animalTypeOuterBox}>
              <View
                style={{
                  ...tagAnimal_.animalTypeInerBox,
                  justifyContent: 'space-between',
                  paddingHorizontal: widthPercentageToDP(4),
                }}>
                <View style={tagAnimal_.animalTypePic}>
                  <Text style={styles.textTitle}>1</Text>

                  <TouchableOpacity
                    onPress={() => this.buttonPressed('1', size_1_icon)}>
                    {this.state.selectedText == '1' ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={size_1_icon}
                      style={{
                        borderWidth: 0.6,
                        borderColor: 'grey',
                        borderRadius: 10,
                      }}
                    />
                  </TouchableOpacity>
                </View>

                <View style={tagAnimal_.animalTypePic}>
                  <Text style={styles.textTitle}>2</Text>

                  <TouchableOpacity
                    onPress={() => this.buttonPressed('2', size_2_icon)}>
                    {this.state.selectedText == '2' ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={size_2_icon}
                      style={{
                        borderWidth: 0.6,
                        borderColor: 'grey',
                        borderRadius: 10,
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View
                style={{
                  ...tagAnimal_.animalTypeInerBox,
                  marginTop: heightPercentageToDP(4),
                  paddingHorizontal: widthPercentageToDP(4),
                  justifyContent: 'space-between',
                }}>
                <View style={tagAnimal_.animalTypePic}>
                  <Text style={styles.textTitle}>3</Text>

                  <TouchableOpacity
                    onPress={() => this.buttonPressed('3', size_3_icon)}>
                    {this.state.selectedText == '3' ? (
                      <Image
                        style={tagAnimal_.checkmarkerStyle}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={size_3_icon}
                      style={{
                        borderWidth: 0.6,
                        borderColor: 'grey',
                        borderRadius: 10,
                      }}
                    />
                  </TouchableOpacity>
                </View>

                <View style={tagAnimal_.animalTypePic}>
                  <Text style={styles.textTitle}>4</Text>

                  <TouchableOpacity
                    onPress={() => this.buttonPressed('4', size_4_icon)}>
                    {this.state.selectedText == '4' ? (
                      <Image
                        style={{...tagAnimal_.checkmarkerStyle}}
                        resizeMode="contain"
                        source={chechmark}
                      />
                    ) : null}
                    <Image
                      resizeMode="contain"
                      source={size_4_icon}
                      style={{
                        borderWidth: 0.6,
                        borderColor: 'grey',
                        borderRadius: 10,
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  textTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
    // paddingVertical: 10,
    fontWeight: 'bold',
    color: 'black',
    fontSize: widthPercentageToDP(4),
  },
});
export default SelectAnimalSize;
