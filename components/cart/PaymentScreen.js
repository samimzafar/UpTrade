import {
  View,
  Text,
  FlatList,
  DeviceEventEmitter,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {Component} from 'react';
import {normalize} from '../../helpers/NormalizeSize';
import {strings} from '../../locales/i18n';
import {Button_, TextField_, TextFieldUpdated_, Loader_} from '../shared/index';
import {
  HomeStyle_,
  checkoutStyle_,
  CommonStyle_,
  farmerPreivewStyle_,
} from '../../styles/index';
import ImageLoad from 'react-native-image-placeholder';

import {ScrollView, TextInput} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import {gradientColors} from '../../utilities/colors';
import {getValue, setValue} from '../../utilities/storageWrapper';
import {
  NETWORK_STATE,
  USER_ID,
  OFFLINE_GOAT_FOR_SYNC,
  OFFLINE_FARMERS_FOR_SYNC,
  FARMERS_OFFLINE,
  FARMER_ADDED_EVENT,
  LOT_PAYMENT_DONE,
  ASYNC_KEYS,
} from '../../utilities/constants';
import {showAlert, logoutUser} from '../../utilities/sharedInstance';
import {InputGroup} from 'native-base';
import CustomAlertComponent from '../shared/CustomAlertComponent';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import Globals from '../../utilities/globals';
import {isRTL} from '../../locales/i18n';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import { addAnimalForDbStore, addAnimalImageForDbStore, internetStatusHandler } from '../../utilities/Methods';

export default class PaymentScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      farmer: '',
      cartData: '',
      remainingAmount: 0,
      total: '',
      advance: '',
      loading: false,
      advanceEditable: true,
      isPaymentDone: false,
      btnEnabled: false,
      alertPresentDelete: false,
    };
    this.onPressAlertPositiveDeleteButton =
      this.onPressAlertPositiveDeleteButton.bind(this);

    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);
  }

  static navigationOptions = ({navigation}) => {
    const {state} = navigation;
    return {
      headerTitle: (
        <Image
          resizeMode="contain"
          style={HomeStyle_.navTitleImage}
          source={require('../../assets/images/Uptrade_Logo_White.png')}
        />
      ),
      headerStyle: {backgroundColor: '#E25A2A'},
      headerTintColor: 'white',
      headerBackTitleStyle: {color: 'transparent'},

      headerLeft: <View />,
      headerRight: (
        <View
          style={{
            flexDirection: 'row-reverse',
            paddingLeft: 12,
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={HomeStyle_.navBtn}
            onPress={() => state.params.handleLogout()}>
            <Image
              style={[HomeStyle_.navImage, {marginRight: 0}]}
              resizeMode="contain"
              source={require('../../assets/images/ic_logout_icon_new.png')}
            />
          </TouchableOpacity>
        </View>
      ),
    };
  };

  componentWillReceiveProps(nextProps) {
    if (this.props.cart != nextProps.cart) {
      this.setState({cartData: nextProps.cart.cart});
    }
    if (this.props.data != nextProps.data) {
      this.onLotAdded(nextProps.data);
    }
    if (this.props.lotPayment != nextProps.lotPayment) {
      this.onLotPaymentDone(nextProps.lotPayment);
    }
  }

  componentDidMount() {
    const {navigation} = this.props;
    this.setState({cartData: this.props.cart.cart});
    const lotData = this.props?.route?.params?.lot;
    this.setState({
      farmer: this.props.cart.farmerData,
      lotData: lotData,
    });

    this.props.navigation.setParams({
      handleLogout: () => this.setState({alertPresentDelete: true}),

      // navigate("AddFarmer3", { show: true })
    });
    //haha
    if (lotData) {
      this.setState({
        advanceEditable: false,
        advance: lotData.advance,
        remainingAmount: parseInt(lotData.remaining_amount),
      });
    }
  }

  onLotPaymentDone(result) {}
  onPressAlertPositiveDeleteButton = () => {
    this.setState({alertPresentDelete: false});
    logoutUser(this.props.navigation);
  };
  onLotAdded(result) {
    console.log('lot -> ', result);

    let {data, loading, error} = result;
    console.log('data of payment', data);
    if (loading != true) {
      this.setState({loading: false});

      if (data.status == 201) {
        this.setState({isPaymentDone: true});
        // showAlert('Uptrade', 'Success');
      } else {
        showAlert('Uptrade', 'Server Error');
      }
    }
    if (error != null) {
      this.setState({loading: false});
      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
    }
  }
  deleteItem(item, index) {
    this.props.removeItem({index: index, item: item});
    // this.props.removeItem(item);
    // console.log("Props ", this.props)
  }
  onPressAlertPositiveButton = () => {
    this.setState({isPaymentDone: false});

    if (this.state.lotData) {
      this.props?.route?.params?.onGoBack(null);
      this.props.navigation.goBack();
    } else {
      DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});
      DeviceEventEmitter.emit(LOT_PAYMENT_DONE, {});

      this.props.emptyCart();
      this?.props.navigation?.goBack(null);
      this?.props.navigation?.goBack(null);
    }
  };

  onChangeAdvance(value) {
    const totalVal = this.state.total == '' ? 0 : parseInt(this.state.total);
    if (totalVal == 0) {
      showAlert('Uptrade', 'Total Amount is required.');
      return;
    }
    if (parseInt(value) > totalVal) {
      showAlert('Uptrade', 'Value cannot be greater than total amount.');
      return;
    }
    // let value = val.replace('Rs. ', '');
    this.setState({advance: value});

    const advanceVal = parseInt(value);
    console.log(totalVal, '-=-=-=', advanceVal);

    if (totalVal > 0 && totalVal >= advanceVal) {
      const remain = totalVal - advanceVal;
      this.setState({remainingAmount: remain});
    }
    console.log(this.state.remainingAmount);
    if (this.state.total != '' && value != '') {
      this.setState({btnEnabled: true});
    }
  }
  onChangeTotalAmount(value) {
    console.log('lotData ', this.state.lotData);

    this.setState({total: value});
    const totalVal = value == '' ? 0 : parseInt(value);
    const advanceVal =
      this.state.advance == '' ? 0 : parseInt(this.state.advance);
    const remainVal = this.state.lotData
      ? parseInt(this.props?.route?.params?.lot?.remaining_amount)
      : 0;
    console.log(totalVal, advanceVal);
    if (this.state.lotData) {
    } else {
      if (totalVal > 0 && totalVal > advanceVal) {
        const remain = totalVal - advanceVal;
        this.setState({remainingAmount: remain});
      } else {
        this.setState({remainingAmount: 0});
      }
    }

    if (value != '' && this.state.advance != '') {
      this.setState({btnEnabled: true});
    }

    if (value > remainVal) {
      if (remainVal != 0) {
        console.log('value', value);
        console.log('remain val', remainVal);
        this.setState({btnEnabled: false});
        return showAlert(
          'Uptrade',
          'Value cannot be greater than remaining amount',
        );
      }
    } else {
      const remain = remainVal - totalVal;
      this.setState({remainingAmount: remain});
    }
  }
  performAddMoreAnimalsAction() {
    this.props.navigation.navigate('TagView', {farmer: this.state.farmer});
  }

  async performUpdatePaymenApi() {
    console.log(this.state.advance);
    console.log(this.state.total);
    console.log(parseInt(this.state.advance) > parseInt(this.state.total));
    if (this.state.lotData) {
      if (this.state.total != '0') {
        this.setState({loading: true});

        const response = await this.props.lotPaymentAPI(
          this.state.lotData.lot_id,
          this.state.total,
        );
        if (response) {
          this.setState({loading: false});
          this.setState({isPaymentDone: true});
        } else {
          this.setState({loading: false});
        }
      } else {
        showAlert('Error', 'Enter total amount');
      }
    } else {
      if (this.state.total != '' && this.state.advance != '') this.performApi();
      else {
        showAlert('Error', 'Enter total amount');
      }
    }
  }

  performApi() {
    let created_by;

    (async () => {
      created_by = await getValue(USER_ID);
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        this.setState({loading: true});
        let data = {
          farmer_id: this.state.farmer.user_id,
          agent_id: created_by,
          village_id: this.state.farmer.village_id,
          total_animal: this.state.cartData.length,
          advance: this.state.advance,
          total_amount: this.state.total,
          remaining_amount: this.state.remainingAmount,
          animal_type: this.state.cartData[0].goat_type,
          animals: this.state.cartData,
        };
        this.props.addLot(
          this.state.farmer.user_id,
          created_by,
          this.state.farmer.village_id,
          this.state.advance,
          this.state.total,
          this.state.remainingAmount,
          this.state.cartData[0].goat_type,
          this.state.cartData,
        );
      } else {
        const animalOfflineId = this.props.route.params.animalOfflineId
        let farmerAnimalObject = this.props.route.params.farmerAnimalObject
        let animalImageObject = this.props.route.params.animalImageObject
        farmerAnimalObject = {
          ...farmerAnimalObject,
          advance: this.state.advance,
          total_amount: this.state.total,
          remaining_amount: this.state.remainingAmount,
        };
        this.props.emptyCart();
        await addAnimalForDbStore(farmerAnimalObject)
        await addAnimalImageForDbStore(animalImageObject,animalOfflineId)
        await setValue(ASYNC_KEYS.CART_ITEM_COUNTER,'0')
        this.setState({loading: false});
        this.props.navigation.goBack(null);
        this.props.navigation.goBack(null);
        // var data = {
        //   farmer_id: this.state.farmer.user_id,
        //   agent_id: created_by,
        //   village_id: this.state.farmer.village_id,
        //   total_animal: this.state.cartData.length,
        //   advance: this.state.advance,
        //   total_amount: this.state.total,
        //   remaining_amount: this.state.remainingAmount,
        //   animal_type: this.state.cartData[0].goat_type,
        //   animals: this.state.cartData,
        // };
        // this.setState({loading: false});
        // offline_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
        // var obj = JSON.parse(offline_data);
        // const {navigation} = this.props;
        // if (obj == null) {
        //   obj = [];
        // }

        // console.log('final -> ', this.state.farmer);

        // var offline_farmer_data, offline_data;
        // offline_data = await getValue(FARMERS_OFFLINE);

        // offline_farmer_data = await getValue(OFFLINE_FARMERS_FOR_SYNC);
        // var usersData = JSON.parse(offline_data);

        // let user_data = JSON.parse(offline_farmer_data);

        // console.log('Found first ->', user_data, ' : ');


        // const user = usersData.filter(
        //   item => item.user_id == this.state.farmer.user_id,
        // );

        // const result = user_data.filter(
        //   item =>
        //     ('fakeID' in item ? '0000' : item.fakeID) ==
        //     this.state.farmer.user_id,
        // );
        // console.log('Found first ->', result, ' : ');
        // let array = [];
        // array = user_data;
        // const tests = user_data.filter(item => item.fakeID == '000');
        // console.log('Found ->', result, ' : ');

        // if (Array.isArray(user) && user.length > 0) {
        //   if ('lot' in user[0]) {
        //     console.log('Found user tst->', user, ' : ');

        //     user[0]['lot'].push(data);
        //   } else {
        //     let arrays = new Array(data);
        //     console.log('Found user tst s->', arrays, ' : ');

        //     user[0]['lot'] = arrays;
        //     console.log('Found user tst->', user[0], ' : ');
        //   }

        //   console.log('Found ->', JSON.stringify(usersData));
        //   setValue(FARMERS_OFFLINE, JSON.stringify(usersData));
        // }

        // if (Array.isArray(result) && result.length > 0) {
        //   if ('lot' in result[0]) {
        //     console.log('Found first tst->', result, ' : ');

        //     result[0]['lot'].push(data);
        //   } else {
        //     let arrays = new Array(data);
        //     console.log('Found first tst s->', arrays, ' : ');

        //     result[0]['lot'] = arrays;
        //     console.log('Found first tst->', result[0], ' : ');
        //   }

        //   console.log('Found ->', JSON.stringify(user_data));
        //   setValue(OFFLINE_FARMERS_FOR_SYNC, JSON.stringify(user_data));
        // } else {
        //   obj.push(data);
        //   console.log('Found goat tst->', JSON.stringify(obj));

        //   setValue(OFFLINE_GOAT_FOR_SYNC, JSON.stringify(obj));
        // }
        // this.props.emptyCart();
        // this.props.navigation.goBack(null);
        // this.props.navigation.goBack(null);
      }
    })();
  }
  render() {
    console.log('farmer data from render', this.state.farmer?.profile_image);
    return (
      <View style={{flex: 1}}>
        <CustomAlertComponent
          displayAlert={this.state.isPaymentDone}
          displayAlertIcon={true}
          alertTitleText={'!شکریہ'}
          alertMessageText={' آپ کی رقم کی ادائیگی کامیابی سے ہوگئی'}
          displayPositiveButton={true}
          positiveButtonText={'OK'}
          displayNegativeButton={false}
          negativeButtonText={'CANCEL'}
          onPressPositiveButton={this.onPressAlertPositiveButton}
          onPressNegativeButton={this.onPressAlertNegativeButton}
        />
        <CustomLogoutAlert
          displayAlert={this.state.alertPresentDelete}
          displayAlertIcon={true}
          alertTitleText={'Alert Title from Props'}
          alertMessageText={strings('app.logout_txt')}
          displayPositiveButton={true}
          positiveButtonText={strings('farmer_registration.yes_')}
          displayNegativeButton={true}
          negativeButtonText={strings('farmer_registration.no_')}
          onPressPositiveButton={this.onPressAlertPositiveDeleteButton}
          onPressNegativeButton={() => {
            this.setState({alertPresentDelete: false});
          }}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{flex: 1}}>
          <View style={[checkoutStyle_.container, {marginTop: 10}]}>
            <View style={[farmerPreivewStyle_.titleContainer]}>
              <Text style={farmerPreivewStyle_.checkoutTitle}>
                {strings('payment_screen.header_title')}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'column',
                // backgroundColor: 'red',
                // marginTop: -20,
              }}>
              <View style={checkoutStyle_.profileImageView}>
                <ImageLoad
                  style={checkoutStyle_.avatar}
                  source={{uri: this.state.farmer?.profile_image}}
                />
                <Text style={[checkoutStyle_.farmerNameText]}>
                  {this.state.farmer?.username}
                </Text>
              </View>
              <View>
                <Text
                  style={[
                    checkoutStyle_.checkoutText,
                    {fontSize: normalize(20)},
                  ]}>
                  {strings('payment_screen.payment_title')}
                </Text>
              </View>
              <View>
                <View style={{flexDirection: 'column', alignItems: 'center'}}>
                  <View
                    style={{flexDirection: 'column', flex: 1, width: '100%'}}>
                    <Text
                      style={[
                        CommonStyle_.inputFieldLabelNew,
                        {
                          color: '#32CB27',
                          textAlign: 'justify',
                          alignSelf: 'flex-start',
                        },
                      ]}>
                      {strings('payment_screen.advance_title')}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        flex: 1,
                        alignItems: 'flex-start',
                        alignContent: 'flex-start',
                      }}>
                      <View
                        style={{
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          alignContent: 'flex-end',
                          alignSelf: 'flex-end',
                          flex: 1,
                        }}>
                        <Image
                          source={require('../../assets/images/ic_advance_icon.png')}
                        />
                      </View>
                      <View
                        style={[
                          checkoutStyle_.textInputContainerStyle,
                          {borderColor: '#E25A2A', borderWidth: 1},
                        ]}>
                        <TextInput
                          style={[checkoutStyle_.textinputStyle]}
                          placeholderTextColor="#32CB27"
                          autoCorrect={false}
                          returnKeyType="done"
                          // onSubmitEditing={(e) => onSubmitEditing(e)}
                          keyboardType="numeric"
                          value={this.state.advance}
                          ref={input => {
                            this.advanceText = input;
                          }}
                          editable={this.state.advanceEditable}
                          clearButtonMode="never"
                          onChangeText={text => this.onChangeAdvance(text)}
                        />
                        <Text
                          style={{
                            fontWeight: '800',

                            color: '#32CB27',
                            fontFamily: 'Roboto-Regular',
                            fontSize: normalize(16),
                            marginEnd: 10,
                            textAlignVertical: 'center',
                            alignSelf: 'center',
                          }}>
                          Rs.{' '}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: 'column',
                      flex: 1,
                      width: '100%',
                      marginTop: normalize(25),
                    }}>
                    <Text
                      style={[
                        CommonStyle_.inputFieldLabelNew,
                        {
                          color: '#2A81CB',
                          textAlign: 'justify',
                          alignSelf: 'flex-start',
                        },
                      ]}>
                      {strings('payment_screen.total_amount')}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        flex: 1,
                        alignItems: 'flex-start',
                        alignContent: 'flex-start',
                      }}>
                      <View
                        style={{
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          alignContent: 'flex-end',
                          alignSelf: 'flex-end',
                          flex: 1,
                        }}>
                        <Image
                          source={require('../../assets/images/ic_full_payment.png')}
                        />
                      </View>
                      <View
                        style={[
                          checkoutStyle_.textInputContainerStyle,
                          {borderColor: '#E25A2A', borderWidth: 1},
                        ]}>
                        <TextInput
                          style={[
                            checkoutStyle_.textinputStyle,

                            {
                              color: '#2A81CB',
                              // borderColor: '#E25A2A',
                              // borderWidth: 1,
                            },
                          ]}
                          // placeholder="4000"
                          placeholderTextColor="#2A81CB"
                          autoCorrect={false}
                          returnKeyType="done"
                          // onSubmitEditing={(e) => onSubmitEditing(e)}
                          keyboardType="numeric"
                          value={this.state.total}
                          ref={input => {
                            this.totalText = input;
                          }}
                          clearButtonMode="never"
                          onChangeText={text => this.onChangeTotalAmount(text)}
                        />
                        <Text
                          style={{
                            fontWeight: '800',
                            color: '#2A81CB',
                            fontFamily: 'Roboto-Regular',
                            fontSize: normalize(16),
                            marginEnd: 10,
                            textAlignVertical: 'center',
                            alignSelf: 'center',
                          }}>
                          Rs.{' '}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      paddingLeft: normalize(20),
                      paddingRight: normalize(20),
                    }}>
                    <Text
                      style={{
                        fontSize: normalize(18),
                        color: 'black',
                        marginTop: 10,
                        flex: 1,
                      }}>
                      {strings('payment_screen.remaining_')}
                    </Text>
                    <Text
                      style={{
                        fontSize: normalize(18),
                        color: 'black',
                        marginTop: 10,
                        flex: 1,
                      }}>
                      Rs {this.state.remainingAmount}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={{flexDirection: 'column'}}>
                <View opacity={this.state.btnEnabled ? 1 : 0.5}>
                  <TouchableOpacity
                    disabled={!this.state.btnEnabled}
                    style={[
                      HomeStyle_.remainingAmountContainer,
                      {
                        minHeight: 80,
                      },
                    ]}
                    onPress={() => this.performUpdatePaymenApi()}>
                    <LinearGradient
                      colors={gradientColors}
                      style={HomeStyle_.remainingAmountGradient}>
                      <View style={HomeStyle_.remainingAmountHeader}>
                        <Image
                          style={{
                            alignSelf: 'center',
                            justifyContent: 'center',
                            transform: [{rotate: '180deg'}],
                            width: normalize(30),
                            height: normalize(25),
                            marginVertical: 10,
                          }}
                          source={require('../../assets/images/Backward_arrow.png')}
                        />
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        {this.state.loading && <Loader_ />}
      </View>
    );
  }
}
