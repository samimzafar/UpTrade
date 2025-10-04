import {
  View,
  Text,
  FlatList,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {Component} from 'react';
import {normalize} from '../../helpers/NormalizeSize';
import {strings} from '../../locales/i18n';
import {Button_} from '../shared/index';
import {
  HomeStyle_,
  checkoutStyle_,
  CommonStyle_,
  farmerPreivewStyle_,
} from '../../styles/index';
import ImageLoad from 'react-native-image-placeholder';
import {Loader_} from '../shared/index';
import {setValue, getValue} from '../../utilities/storageWrapper';
import {
  NETWORK_STATE,
  OFFLINE_GOAT_FOR_SYNC,
} from '../../../app/utilities/constants';
import {saveImageTo} from '../../utilities/imageStoring';
import {
  gender_male_icon,
  gender_female_icon,
  maleTeethIcon,
  femaleTeethIcon,
  neuterIcon,
  hermIcon,
} from '../../utilities/images';
import {ScrollView} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import {gradientColors} from '../../utilities/colors';
import {
  showAlertWithCallback,
  logoutUser,
} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import {heightPercentageToDP} from 'react-native-responsive-screen';

export default class Checkout extends Component {
  constructor(props) {
    super(props);
    this.state = {
      farmer: '',
      cartData: '',
      alertPresent: false,
      alertPresentDelete: false,
      itemToDelete: {},
    };
    this.onPressAlertPositiveButton =
      this.onPressAlertPositiveButton.bind(this);
    this.onPressAlertPositiveDeleteButton =
      this.onPressAlertPositiveDeleteButton.bind(this);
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
  onPressAlertPositiveButton = () => {
    this.setState({alertPresent: false});
    logoutUser(this.props.navigation);
  };
  onPressAlertPositiveDeleteButton = () => {
    this.setState({alertPresentDelete: false});
    const item = this.state.itemToDelete;
    this.props.removeItem({index: item.index, item: item.item});
  };
  componentWillReceiveProps(nextProps) {
    if (this.props.cart != nextProps.cart) {
      this.setState({cartData: nextProps.cart.cart});
    }
  }

  componentDidMount() {
    const {navigation} = this.props;
    this.setState({cartData: this.props.cart.cart});
    this.setState({
      // farmer: navigation.getParam('farmer', '')
      farmer: this.props.cart.farmerData,
    });

    this.props.navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    this.props.navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),

      // navigate("AddFarmer3", { show: true })
    });
  }

  deleteItem(item, index) {
    this.setState({itemToDelete: {item, index}});
    this.setState({alertPresentDelete: true});
  }

  editItem(item, index) {
    const dataSs = {
      farmer_id: '19',
      goat_age: '6 - 12',
      goat_gender: 'male',
      goat_weight: '522',
      goat_type: 'goat',
      goat_tag_no: '1212112',
      goat_fiziq: '3',
      goat_breed: 'sindhi',
      goat_health: 'tick',
      goat_pic: {
        uri: 'file:///storage/emulated/0/Android/data/com.uptrade.agentapp/files/Pictures/image-46f09c27-91d3-4d78-9620-375577b9a063.jpg',
      },
      goat_image: '1583933015.image',
    };
    let data = {
      oldObj: index,
      newObj: dataSs,
    };
    // this.props.replaceItem(data);
    this.props.navigation.navigate('TagView', {
      farmer: this.state.farmer,
      isEditFlow: true,
      editItemIndex: index,
    });
  }

  getImageSourcer(item) {
    let source = maleTeethIcon;
    switch (item.gender) {
      case 'male':
        source = maleTeethIcon;
        break;

      case 'female':
        source = femaleTeethIcon;
        break;
      case 'cast':
        source = neuterIcon;
        break;
      case 'herm':
        source = hermIcon;
        break;
    }
    return source;
  }
  addViews(item, index) {
    return (
      <View
        style={{
          flexDirection: 'row-reverse',
        }}>
        <View
          style={{
            flexDirection: 'column',
            elevation: 6,
            padding: normalize(10),
            shadowColor: 'rgba(0, 0, 0, 0.5)',
            shadowOffset: {width: 0, height: 1},
            shadowOpacity: 0.5,
            borderColor: '#F9E1D8',
            // shadowRadius: 2,
            backgroundColor: '#FCEFEA',
            borderRadius: normalize(4),
            // flexWrap: 'wrap',
            // justifyContent: 'space-between',

            alignSelf: 'center',
          }}>
          <TouchableOpacity
            style={{justifyContent: 'center', marginTop: 0, padding: 3}}
            onPress={() => this.editItem(item, index)}>
            <Image
              resizeMode="contain"
              style={checkoutStyle_.checkoutEditItem}
              source={require('../../assets/images/ic_edit_orange.png')}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            marginEnd: normalize(30),
            alignContent: 'center',
          }}>
          <View style={checkoutStyle_.profileImageView}>
            <ImageLoad
              style={checkoutStyle_.goatAvatar}
              source={{uri: item?.goat_pic?.uri}}
            />
          </View>
          <View
            style={{
              flexDirection: 'column',
              marginEnd: 10,
              flex: 1,
              justifyContent: 'center',
            }}>
            <View style={{flexDirection: 'row', alignContent: 'center'}}>
              <Text
                style={[
                  checkoutStyle_.farmerNameText,
                  {
                    fontWeight: 'bold',
                    marginEnd: 20,
                    marginBottom: 12,
                    fontSize: 20,
                    alignSelf: 'center',
                  },
                ]}>
                {'کلو ' + item.goat_weight}
              </Text>
              <View style={checkoutStyle_.divider} />
              <Image
                resizeMode="contain"
                style={{
                  width: normalize(25),
                  height: normalize(25),
                  alignSelf: 'center',
                }}
                source={this.getImageSourcer(item)}
              />
            </View>
          </View>
        </View>
      </View>
    );
  }

  performPaymentAction() {
    if (this.props.route.params.bulk) {
      this.props.navigation.navigate('BulkPayment', {
        farmer: this.state.farmer,
      });
    } else {
      this.props.navigation.navigate('Payment', {
        farmer: this.state.farmer,
        animalOfflineId: this.props.route.params.animalOfflineId,
        farmerAnimalObject: this.props.route.params.farmerAnimalObject,
        animalImageObject: this.props.route.params.animalImageObject,
      });
    }
  }

  performAddMoreAnimalsAction() {
    this.props.navigation.navigate('TagView', {farmer: this.state.farmer});
  }
  FlatListItemSeparator = () => {
    return <View style={CommonStyle_.listDivider} />;
  };
  render() {
    return (
      <View style={[checkoutStyle_.container, {marginTop: 20}]}>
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
          alertMessageText={strings('app.remove_item_cart')}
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
          style={{
            marginBottom: normalize(12),
          }}>
          <View style={{flexDirection: 'column'}}>
            <View
              style={{
                flexDirection: 'row',
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingBottom: 10,
                marginLeft: 0,
                marginBottom: 15,
              }}>
              <Text
                style={[
                  checkoutStyle_.farmerNameText,
                  {marginStart: 0, textAlign: 'center'},
                ]}>
                {this.state.farmer.username}
              </Text>
            </View>
            <FlatList
              data={this.state.cartData}
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={this.FlatListItemSeparator}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View
                  style={{
                    flexDirection: 'column',
                    marginBottom: 10,
                  }}>
                  {this.addViews(item, index)}
                </View>
              )}></FlatList>
            <View style={{flexDirection: 'column'}}>
              {this.state.cartData.length > 0 && (
                <TouchableOpacity
                  style={HomeStyle_.remainingAmountContainer}
                  onPress={() => this.performPaymentAction()}>
                  <LinearGradient
                    colors={gradientColors}
                    style={{
                      ...HomeStyle_.remainingAmountGradient,
                      paddingVertical: heightPercentageToDP(2),
                    }}>
                    <View style={HomeStyle_.remainingAmountHeader}>
                      <Image
                        style={{alignSelf: 'center'}}
                        source={require('../../assets/images/ic_cash_white_new.png')}
                      />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }
}
