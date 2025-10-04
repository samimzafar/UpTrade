import AsyncStorage from '@react-native-async-storage/async-storage';
import {format, parseISO} from 'date-fns';
import React, {Component} from 'react';
import {
  DeviceEventEmitter,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ImageLoad from 'react-native-image-placeholder';
import {Icons} from '../../assets/images';
import {normalize} from '../../helpers/NormalizeSize';
import {strings} from '../../locales/i18n';
import {
  HomeStyle_,
  checkoutStyle_,
  farmerDetailStyle_,
  farmerPreivewStyle_,
} from '../../styles/index';
import {AppColors} from '../../utilities/colors';
import {ASYNC_KEYS, FARMER_ADDED_EVENT, GET_ANIMAL_TYPE, LOT_PAYMENT_DONE} from '../../utilities/constants';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import {Loader_} from '../shared/index';
import {
  buffallo_type_icon,
  cow_type_icon,
  goat_type_icon,
  health_cross,
  health_tick,
  notAvailable,
  sheep_type_icon,
} from './../../utilities/images';
import {logoutUser} from './../../utilities/sharedInstance';
import { getValue, setValue } from '../../utilities/storageWrapper';
import { apiGetCall } from '../../utilities/APIManager';
const {width, height} = Dimensions.get('window');

export default class FarmerPreview extends Component {
  constructor(props) {
    super(props);
    this.pressed = false;
    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);
    this.onPressAlertPositiveDeleteButton =
      this.onPressAlertPositiveDeleteButton.bind(this);
    this.onPressAlertLotBtn = this.onPressAlertLotBtn.bind(this);

    this.state = {
      loading: false,
      farmer: '',
      farmerDetailData: '',
      alertPresent: false,
      alertPresentDelete: false,
      showCartAlert: false,
      bulkBtn: false,
      fromFarmer: true,
      data:[],
      internetFailed:"false"
    };
  }

  static navigationOptions = ({navigation}) => {
    const {state} = navigation;
    console.log('Params - ', state.params.cartCounter);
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

      headerLeft: (
        <TouchableOpacity
          style={HomeStyle_.navCart}
          disabled={
            !(
              state.params.cartCounter != undefined &&
              state.params.cartCounter != 0
            )
          }
          onPress={() => {
            state.params.handleCheckout();
          }}>
          <Image
            style={[HomeStyle_.navImage, {alignSelf: 'flex-end'}]}
            resizeMode="contain"
            source={require('../../assets/images/ic_cart.png')}
          />
          {state.params.cartCounter != undefined &&
            state.params.cartCounter != 0 && (
              <View style={checkoutStyle_.checkiutCounterContainer}>
                <Text style={checkoutStyle_.checkoutCounter}>
                  {state.params.cartCounter}
                </Text>
              </View>
            )}
        </TouchableOpacity>
      ),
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

  onPressAlertLotBtn = () => {
    this.setState({showCartAlert: false});
    this.props.emptyCart();
  };
  onPressAlertPositiveButton = () => {
    this.setState({alertPresent: false});

    logoutUser(this.props.navigation);
  };

  onPressAlertPositiveDeleteButton = () => {
    this.setState({alertPresentDelete: false});
    this.doDeleteAction(this.state.itemToDelte);
  };

  componentWillReceiveProps(nextProps) {
    AsyncStorage.setItem(
      'cartCounter',
      JSON.stringify(nextProps?.route?.params?.cartCounter),
    );
    if (this.props.cart?.cart != nextProps.cart?.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data?.data != this.props.data?.data) {
      this.onGetFarmerDetails(nextProps?.data);
    }
  }
  async componentDidMount() {
    console.log(
      '===============> FARMER DETAILS ::',
      this.props.route.params?.farmer,
    );
    await setValue(ASYNC_KEYS.FARMER_DETAILS, JSON.stringify(this.props.route.params))
    this.props.navigation.setParams({
      cartCounter: this.props.cart?.totalItems,
    });
    this.props.navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),
    });

    this.setState({
      farmer: this.props.route.params.farmer,
      internetFailed:this.props.route.params.netStatusFailed
    });
    console.log('FROM FARMERSSSSSS', this.props.route.params.farmer);
    this.setState({
      fromFarmer: this.props?.route?.params?.fromFarmer,
    });

    this.forceUpdate();
    var farmer_data = this.props?.route?.params?.farmer;
    var fromFarmer = this.props?.route?.params?.fromFarmer;
    console.log('call api details', this.props?.route?.params?.fromFarmer);
    var image;
    if (farmer_data?.bisp == 'true') {
      image = health_tick;
    } else {
      image = health_cross;
    }
    this.setState({loading: true}, () =>
      this.props.getFarmerDetail(
        fromFarmer ? farmer_data?.user_id : farmer_data,
      ),
    );
    // this.performRequest()
    var data = [
      {
        name: farmer_data?.username,
        icon: farmer_data?.profile_image,
        value: '',
        showImage: false,
      },
      {
        name: strings('farmer_registration.cnic_title'),
        icon: require('../../assets/images/icon_contact.png'),
        value: farmer_data?.cnic,
        showImage: false,
      },
      {
        name: strings('farmer_registration.phone_title'),
        icon: require('../../assets/images/icon_phone.png'),
        value: farmer_data?.phone,
        showImage: false,
      },
      {
        name: strings('farmer_registration.family_members_title'),
        icon: require('../../assets/images/money_icon.png'),
        value: farmer_data?.family_members,
        showImage: false,
      },
      {
        name: strings('farmer_registration.bisp'),
        icon: require('../../assets/images/money_icon.png'),
        value: farmer_data?.bisp,
        showImage: true,
        path: image,
      },
      {
        name: strings('farmer_registration.na_title'),
        icon: require('../../assets/images/icon_na.png'),
        value: farmer_data?.na_id,
        showImage: false,
      },
      {
        name: strings('farmer_registration.address_title'),
        icon: require('../../assets/images/icon_home.png'),
        value: farmer_data?.address,
        showImage: false,
      },
    ];
    this.setState({data: data});

    DeviceEventEmitter.addListener(
      LOT_PAYMENT_DONE,
      this.performRequest.bind(this),
    );

    // this.forceUpdate();
  }

  performRequest = async () => {
    this.setState({loading: true});
    console.log(" farmer detail performRequest ",this.props,);
    this.props.getFarmerDetail(
      this.state.fromFarmer ? this.state.farmer?.user_id : this.state.farmer,
    );
  };

  componentWillUnmount() {
    DeviceEventEmitter.removeListener(LOT_PAYMENT_DONE, this.performRequest);
  }

  onGetFarmerDetails(response) {
    const {data, loading, error} = response;
    if (data.status == 200) {
      this.setState({loading: false});
      this.setState({farmer: data?.data});
    } else {
      if (!loading) this.setState({loading: false});
    }
  }

  animalTabOnPressHandler = async({bulkSelected}) => {
    const asyncAnimalCategoriesListing = await getValue(ASYNC_KEYS.ANIMAL_CATEGORIES_LISTING);
    let farmerData = this.props.cart.farmerData;
    console.log('Data farmer - >', farmerData);

    if (farmerData != '' && this.state.farmer?.user_id != farmerData.user_id) {
      this.setState({showCartAlert: true});
    } else if (bulkSelected) {
      this.props.navigation.navigate('TagView', {
        farmer: this.state.farmer,
        bulk: true,
        reloadPage: this.reloadPage,
      });
    } else {
      this.props.navigation.navigate('TagView', {
        farmer: this.state.farmer,
        bulk: false,
        reloadPage: this.reloadPage,
        navigation:this.props.navigation,
        animalListingData:asyncAnimalCategoriesListing
      });
    }
  };

  async doDeleteAction(item) {
    this.setState({loading: true});
    const response = await this.props.deleteLot(item.lot_id);
    // console.log("Reponse ", this.props.deleteLot.data)
    this.setState({loading: false});

    if (response) {
      // console.log("Reponse ", this.props.deleteLot.data)

      const index = this.state.farmer?.lot.indexOf(item);
      // const index = array.indexOf(5);
      if (index > -1) {
        this.state.farmer?.lot.splice(index, 1);
      }
      DeviceEventEmitter.emit(FARMER_ADDED_EVENT, {});

      this.forceUpdate();
      // this.props.deleteLot.data
    } else {
    }
  }

  performDeleteLot(item) {
    this.setState({alertPresentDelete: true});
    this.setState({itemToDelte: item});
  }

  performPaymentAction(item) {
    this.props.navigation.navigate('Payment', {
      farmer: this.state.farmer,
      lot: item,
      onGoBack: () => this.refresh(),
    });
  }
  reloadPage(loading = true) {
    console.log('I am called/.........', this.props);
    this.setState({loading: loading});
    this.refresh();
  }

  refresh() {
    this.setState({loading: true}, () =>
      this.props.getFarmerDetail(
        this.state.fromFarmer ? this.state.farmer?.user_id : this.state.farmer,
      ),
    );
  }
  getAnimalImageTypePic(type) {
    let source = goat_type_icon;
    switch (type) {
      case 'goat':
        source = goat_type_icon;
        break;

      case 'sheep':
        source = sheep_type_icon;
        break;

      case 'cow':
        source = cow_type_icon;
        break;

      case 'buffallo':
        source = buffallo_type_icon;
        break;
    }
    return source;
  }
  addViews(item, index) {
    let bulkTotalAmount
    let bulkRemainingAmount
    const bulkOffline=item?.bulkOffline
    if(bulkOffline){
      bulkRemainingAmount=item.demand_amount-item.advance
      bulkTotalAmount=item.demand_amount
    }
    let animaalName;
    if(item.animal_type=="cow"||item.animal_type=="3"){
      animaalName=strings('tag_animal.cow')
    }else if(item.animal_type=="goat"||item.animal_type=="1"){
      animaalName=strings('tag_animal.goat')
    }else if(item.animal_type=="sheep"||item.animal_type=="2"){
      animaalName=strings('tag_animal.sheep')
    }else if(item.animal_type=="buffalo"||item.animal_type=="4"){
      animaalName=strings('tag_animal.buffalo')
    }
    let formattedDate = '';
    if (item.created_at) {
      let newData = Date.parse(item.created_at);
      let nn = parseISO(item.created_at);
      formattedDate = format(parseISO(item.created_at), 'MM/dd/yyyy');
    }
    return (
      <View
        style={{
          flexDirection: 'column',
          paddingHorizontal: normalize(10),
          marginBottom: normalize(11),
        }}>
        <View style={{flexDirection: 'row', paddingVertical: normalize(10)}}>
          <View style={{flexDirection: 'row', flex: 1}}>
            <ImageLoad
              style={[farmerDetailStyle_.avatar, {marginEnd: 10}]}
              source={this.state.internetFailed ? notAvailable : { uri: item?.lot_image }
              }
            />

            <View>
              {!this.state.internetFailed && <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 20,
                }}>
                <Image
                  resizeMode="contain"
                  style={[farmerPreivewStyle_.imageIconStyle]}
                  source={require('../../assets/images/payment/ic_calendar.png')}
                />
                <Text style={[farmerPreivewStyle_.listItemName]}>
                  {formattedDate}
                </Text>
              </View>}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: normalize(5),
                }}>
                <Image
                  resizeMode="contain"
                  style={farmerPreivewStyle_.imageIconStyle}
                  source={require('../../assets/images/animal_breed/ic_animalCount.png')}
                />
                <Text style={[farmerPreivewStyle_.listItemName]}>
                  {' '}
                  {item.total_animal}{' '}
                  {this.state.internetFailed ? animaalName : item?.animal_type == 1
                    ? strings('tag_animal.goats')
                    : item?.animal_type == 2
                      ? strings('tag_animal.sheep')
                      : item?.animal_type == 3
                        ? strings('tag_animal.cow')
                        : strings('tag_animal.buffalo')}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{flexDirection: 'column', marginTop: -18}}>
          <View style={{flexDirection: 'row'}}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  marginStart: 0,
                  flex: 3,
                  color: '#2A81CB',
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {strings('farmer_details.total_amount')}
            </Text>

            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  flex: 3,
                  color: '#2A81CB',

                  textAlign: 'right',
                  fontWeight: '400',
                },
              ]}>
              Rs. {bulkOffline ? bulkTotalAmount : item.total_amount}
            </Text>
            <View style={{flex: 1}} />
          </View>
          <View style={{flexDirection: 'row', marginTop: 8}}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  marginStart: 0,
                  color: '#32CB27',
                  flex: 3,
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {strings('farmer_details.advance_amount')}
            </Text>

            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  flex: 3,
                  color: '#32CB27',
                  textAlign: 'right',
                  fontWeight: '400',
                },
              ]}>
              Rs. {item.advance}
            </Text>
            <View style={{flex: 1}}>
              <Text
                style={[
                  farmerPreivewStyle_.listItemName,
                  {
                    color: '#707070',
                    textAlign: 'left',
                    fontWeight: '400',
                  },
                ]}>
                -
              </Text>
            </View>
          </View>
          <View
            style={{
              height: 1,
              width: '100%',
              backgroundColor: '#B3B3B3',
              marginTop: 10,
              marginBottom: 10,
            }}
          />
          <View style={{flexDirection: 'row'}}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  marginStart: 0,
                  flex: 3,
                  color: '#D41B1B',
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {strings('farmer_details.remaining_amount')}
            </Text>

            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  flex: 3,
                  color: '#D41B1B',
                  textAlign: 'right',
                  fontWeight: '400',
                },
              ]}>
              Rs. {bulkOffline ? bulkRemainingAmount : item.remaining_amount}
            </Text>
            <View style={{flex: 1}} />
          </View>
        </View>
        {item.remaining_amount != '0' && (
          <TouchableOpacity
            disabled={item?.lot_status == 'rejected'||this.state.internetFailed}
            onPress={() => this.performPaymentAction(item)}
            style={{
              marginTop: normalize(15),
              backgroundColor: '#F4AF4A',
              borderRadius: normalize(25),
              opacity: item?.lot_status == 'rejected'||this.state.internetFailed ? 0.5 : 1,
            }}>
            <View
              style={{
                padding: 13,
              }}>
              <Image
                style={{alignSelf: 'center'}}
                source={require('../../assets/images/ic_cash_white_new.png')}
              />
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  }
  FlatListItemSeparator = () => {
    return <View style={{height: 14}} />;
  };

  addFarmerDeails() {
    return (
      <View style={{flexDirection: 'column'}}>
        <View style={[farmerPreivewStyle_.flatListView]}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Image
              resizeMode="contain"
              style={farmerPreivewStyle_.imageIconStyle}
              source={require('../../assets/images/farmer/ic_person_orange.png')}
            />
          </View>
          <View
            style={{
              flex: 4,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {this.state.farmer?.username}{' '}
            </Text>
          </View>
        </View>

        <View style={[farmerPreivewStyle_.flatListView]}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Image
              resizeMode="contain"
              style={farmerPreivewStyle_.imageIconStyle}
              source={require('../../assets/images/farmer/ic_cnic_new.png')}
            />
          </View>
          <View
            style={{
              flex: 4,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {this.state.farmer?.cnic}
            </Text>
          </View>
        </View>

        <View style={[farmerPreivewStyle_.flatListView]}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Image
              resizeMode="contain"
              style={farmerPreivewStyle_.imageIconStyle}
              source={require('../../assets/images/farmer/ic_phone_new.png')}
            />
          </View>
          <View
            style={{
              flex: 4,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  textAlign: 'justify',
                  fontWeight: '400',
                  color: AppColors.blue,
                  textDecorationLine: 'underline',
                },
              ]}>
              {this.state.farmer?.phone}{' '}
            </Text>
          </View>
        </View>

        <View style={[farmerPreivewStyle_.flatListView]}>
          <View
            style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Image
              resizeMode="contain"
              style={farmerPreivewStyle_.imageIconStyle}
              source={require('../../assets/images/farmer/ic_home_new.png')}
            />
          </View>
          <View
            style={{
              flex: 4,
              flexDirection: 'column',
              justifyContent: 'center',
            }}>
            <Text
              style={[
                farmerPreivewStyle_.listItemName,
                {
                  textAlign: 'justify',
                  fontWeight: '400',
                },
              ]}>
              {this.state.farmer?.address}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  render() {
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'white',
          }}>
          <CustomLogoutAlert
            displayAlert={this.state.alertPresent}
            displayAlertIcon={true}
            alertTitleText={'Alert Title from Props'}
            alertMessageText={strings('app.logout_txt')}
            displayPositiveButton={true}
            positiveButtonText={strings('farmer_registration.yes_')}
            displayNegativeButton={true}
            negativeButtonText={strings('farmer_registration.no_')}
            onPressPositiveButton={this.onPressAlertPositiveButton}
            onPressNegativeButton={() => {
              this.setState({alertPresent: false});
            }}
          />
          <CustomGenericAlert
            displayAlert={this.state.alertPresentDelete}
            displayAlertIcon={true}
            alertTitleText={'Alert Title from Props'}
            alertMessageText={strings('farmer_details.order_discard')}
            displayPositiveButton={true}
            positiveButtonText={strings('farmer_registration.yes_')}
            displayNegativeButton={true}
            negativeButtonText={strings('farmer_registration.no_')}
            onPressPositiveButton={this.onPressAlertPositiveDeleteButton}
            onPressNegativeButton={() => {
              this.setState({alertPresentDelete: false});
            }}
          />
          <CustomGenericAlert
            displayAlert={this.state.showCartAlert}
            displayAlertIcon={true}
            alertTitleText={'Alert Title from Props'}
            alertMessageText={strings('farmer_details.order_discard')}
            displayPositiveButton={true}
            positiveButtonText={strings('farmer_registration.yes_')}
            displayNegativeButton={true}
            negativeButtonText={strings('farmer_registration.no_')}
            onPressPositiveButton={this.onPressAlertLotBtn}
            onPressNegativeButton={() => {
              this.setState({showCartAlert: false});
            }}
          />
          <View
            style={{
              marginStart: normalize(20),
              marginEnd: normalize(20),
            }}>
            <View
              style={{
                flexDirection: 'column',
                paddingBottom: 10,
                marginTop: 20,
              }}>
              {this.state.fromFarmer && (
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginBottom: normalize(10),
                  }}>
                  <TouchableOpacity
                    style={{
                      alignSelf: 'center',
                      backgroundColor: '#F76A38',
                      borderRadius: 6,
                      alignItems: 'center',
                    }}
                    onPress={() => {
                      this.animalTabOnPressHandler({bulkSelected:true});
                    }}>
                    <View style={farmerPreivewStyle_.addAnimalButton}>
                      <Image
                        resizeMode="contain"
                        style={{
                          width: normalize(12),
                          height: normalize(12),
                          marginEnd: 10,
                        }}
                        source={require('../../assets/images/add_btn.png')}
                      />
                      <Image
                        resizeMode="contain"
                        style={{
                          width: normalize(25),
                          height: normalize(25),
                        }}
                        source={require('../../assets/images/ic_animalBulk.png')}
                      />
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={{
                      alignSelf: 'center',
                      backgroundColor: '#F76A38',
                      borderRadius: 6,
                      alignItems: 'center',
                    }}
                    onPress={() => this.animalTabOnPressHandler({bulkSelected:false})}
                    >
                    <View style={farmerPreivewStyle_.addAnimalButton}>
                      <Image
                        resizeMode="contain"
                        style={{
                          width: normalize(12),
                          height: normalize(12),

                          // marginStart: 6,
                          marginEnd: 8,
                        }}
                        source={require('../../assets/images/add_btn.png')}
                      />
                      <Image
                        resizeMode="contain"
                        style={{
                          width: normalize(25),
                          height: normalize(25),
                        }}
                        source={require('../../assets/images/ic_animalSingle.png')}
                      />
                    </View>
                  </TouchableOpacity>
                </View>
              )}
              {this.state.fromFarmer && (
                <Text style={checkoutStyle_.checkoutTitle}>
                  {strings('farmer_registration.title')}
                </Text>
              )}
              <View
                style={[
                  checkoutStyle_.titleContainer,
                  {flexDirection: 'row', justifyContent: 'space-between'},
                ]}></View>
              <FlatList
                style={{
                  marginTop: 10,
                  marginBottom: 20,
                }}
                ItemSeparatorComponent={this.FlatListItemSeparator}
                contentContainerStyle={{
                  paddingBottom: 150,
                }}
                data={
                  this.state.fromFarmer
                    ? this.state.farmer?.lot
                    : this.state.farmer?.lot.filter(
                        item =>
                          item?.lot_id == this.props?.route?.params?.lotID,
                      )
                }
                showsHorizontalScrollIndicator={false}
                horizontal={false}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={() => {
                  return (
                    <View>
                      <View
                        style={{
                          marginBottom: 10,
                          backgroundColor: '#F6F6F6',
                          borderRadius: 4,
                          padding: normalize(10),
                        }}>
                        {!this.state.fromFarmer && (
                          <Text style={checkoutStyle_.farmerDetailTitle}>
                            {strings('farmer_registration.title')}
                          </Text>
                        )}
                        <ImageLoad
                          style={[farmerDetailStyle_.avatar]}
                          source={{uri: this.state.farmer?.profile_image}}
                        />

                        {this.addFarmerDeails()}
                      </View>
                    </View>
                  );
                }}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={{
                        flexDirection: 'column',
                      }}>
                      <View
                        style={{
                          backgroundColor: '#F6F6F6',
                          borderRadius: normalize(6),
                        }}>
                        {this.addViews(item, index)}
                      </View>
                    </View>
                  )
                }}
              />
              <View style={{marginBottom: 10}}></View>
            </View>
          </View>
          {this.state.loading && <Loader_ />}
        </View>
      </ScrollView>
    );
  }

  _renderTitleIndicator() {
    return <PagerTitleIndicator titles={['one', 'two', 'three']} />;
  }

  _renderDotIndicator() {
    return (
      <PagerDotIndicator
        style={{bottom: null, top: 5}}
        pageCount={11}
        dotStyle={{height: 20, width: 20, borderRadius: 10, margin: 5}}
        selectedDotStyle={{
          height: 20,
          width: 20,
          borderRadius: 10,
          backgroundColor: '#2699FB',
          margin: 5,
        }}
      />
    );
  }
}
