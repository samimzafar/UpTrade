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

import {normalize} from '../../helpers/NormalizeSize';
import {strings} from '../../locales/i18n';

import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {healthIcon, health_cross, health_tick} from './../../utilities/images';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;

export class AnimalHealth extends Component {
  state = {
    selectedText: '',
    editItem: '',
    vaccinationArray: this.props?.vaccinationList,
    isHealthy: -1,
    vaccinationResult: [],
  };
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    this.performAction(this.props);
  }
  performAction(props) {
    this.setState({
      selectedText: props.onEditItem.goat_health,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      this.setState({selectedText: props.onEditItem.goat_health});
      this.performActionss(props.onEditItem.goat_health);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(health_val) {
    if (health_val == 'tick') {
      this.buttonPressed(health_val, health_tick);
    } else {
      this.buttonPressed(health_val, health_cross);
    }
  }

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    this.setState({selectedText: text});

    this.props.onselectHealth(text, icon);
  }
  injectionCheck = (vacItem, state) => {
    let tempArray = this.state.vaccinationResult;
    if (
      tempArray.find(item => item?.vaccination_id == vacItem?.vaccination_id) !=
      undefined
    ) {
      let vaccination_status = tempArray.find(
        item => item?.vaccination_id == vacItem?.vaccination_id,
      ).vaccination_status;
      console.log('is VAC::', vaccination_status);
      if (vaccination_status != state) {
        tempArray.find(
          item => item?.vaccination_id == vacItem?.vaccination_id,
        ).vaccination_status = state == true ? 1 : 0;

        this.setState({vaccinationResult: tempArray});
        console.log('temp Array::', tempArray);
      }
    } else {
      tempArray.push({
        vaccination_id: vacItem?.vaccination_id,
        vaccination_status: state == true ? 1 : 0,
      });
      this.setState({vaccinationResult: tempArray});

      this.props.onselectHealth(
        this.state.isHealthy,
        this.state.vaccinationResult,
      );

      console.log('UNDEFINED');
    }
    console.log('Temp Array:::', tempArray);
  };

  render() {
    console.log(this.state.vaccinationArray);
    return (
      <View style={{flex: 1, backgroundColor: '#fff'}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <Text style={styles.titleText}>
            {strings('tag_animal.health_question')}
          </Text>
          <Image
            resizeMode="contain"
            source={healthIcon}
            style={{alignSelf: 'center'}}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: heightPercentageToDP(2),
              paddingHorizontal: widthPercentageToDP(5),
            }}>
            <TouchableOpacity
              onPress={() => {
                this.setState({isHealthy: 1});
                this.props.onselectHealth(
                  1,
                  this.state.vaccinationResult,
                );
              }}>
              <Image
                source={
                  this.state.isHealthy == -1 || this.state.isHealthy == 0
                    ? require('../../assets/images/HealthTick.png')
                    : require('../../assets/images/filledHealthy.png')
                }
                style={styles.healthImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                this.setState({isHealthy: 0});
                this.props.onselectHealth(
                  0,
                  this.state.vaccinationResult,
                );
              }}>
              <Image
                source={
                  this.state.isHealthy == -1 || this.state.isHealthy == 1
                    ? require('../../assets/images/HealthCross.png')
                    : require('../../assets/images/filledUnHealthy.png')
                }
                style={styles.healthImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.line} />
          <Image
            source={require('../../assets/images/VaccineInjection.png')}
            style={styles.vaccineImage}
            resizeMode="contain"
          />
          <View style={{height: heightPercentageToDP(2)}} />

          {this.state.vaccinationArray?.map((vacItem, index) => {
            return (
              <View
                style={{marginTop: index != 0 ? heightPercentageToDP(1.5) : 0}}>
                <View
                  style={{
                    paddingHorizontal: widthPercentageToDP(5),
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flex: 1,
                    }}>
                    <TouchableOpacity
                      onPress={() => this.injectionCheck(vacItem, true)}>
                      <Image
                        source={
                          this.state.vaccinationResult?.find(
                            item =>
                              item?.vaccination_id == vacItem?.vaccination_id,
                          )?.vaccination_status == 1
                            ? require('../../assets/images/VacFillTick.png')
                            : require('../../assets/images/VacTick.png')
                        }
                        style={{
                          height: widthPercentageToDP(12),
                          width: widthPercentageToDP(12),
                        }}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => this.injectionCheck(vacItem, false)}>
                      <Image
                        source={
                          this.state.vaccinationResult?.find(
                            item =>
                              item?.vaccination_id == vacItem?.vaccination_id,
                          )?.vaccination_status == 0
                            ? require('../../assets/images/VacFillCross.png')
                            : require('../../assets/images/VacCross.png')
                        }
                        style={{
                          height: widthPercentageToDP(12),
                          width: widthPercentageToDP(12),
                        }}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  </View>
                  <Text
                    style={{
                      flex: 2,
                      color: '#707070',
                      fontFamily: 'Roboto-Medium',
                      fontSize: normalize(14),
                    }}>
                    {vacItem?.vaccination_name}
                  </Text>
                </View>
                <View style={styles.line} />
              </View>
            );
          })}
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  titleText: {
    color: '#707070',
    fontFamily: 'Roboto-Bold',
    fontSize: normalize(20),
    textAlign: 'center',
    marginTop: heightPercentageToDP(2),
    paddingVertical: heightPercentageToDP(1.5),
  },
  healthImage: {
    height: widthPercentageToDP(25),
    width: widthPercentageToDP(25),
  },
  vaccineImage: {
    height: widthPercentageToDP(15),
    width: widthPercentageToDP(15),
    alignSelf: 'center',
    marginTop: heightPercentageToDP(2),
  },
  line: {
    width: '100%',
    height: heightPercentageToDP(0.15),
    backgroundColor: '#EFEFEF',
    marginTop: heightPercentageToDP(1),
  },
});
export default AnimalHealth;
