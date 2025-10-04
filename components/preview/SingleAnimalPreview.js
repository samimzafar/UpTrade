import {
  View,
  Text,
  FlatList,
  Dimensions,
  Image,
  ScrollView,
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
import {animalPreviewStyle_} from '../../styles/index';
import ImageLoad from 'react-native-image-placeholder';
import {Loader_} from '../shared/index';
import {setValue, getValue} from '../../utilities/storageWrapper';
import {ASYNC_KEYS, NETWORK_STATE, OFFLINE_GOAT_FOR_SYNC} from '../../utilities/constants';
import {saveImageTo} from '../../utilities/imageStoring';
const {width, height} = Dimensions.get('window');
import RNFS from 'react-native-fs';
import LinearGradient from 'react-native-linear-gradient';
import {gradientColors} from '../../utilities/colors';
import {logoutUser} from '../../utilities/sharedInstance';
import CustomGenericAlert from '../shared/CustomGenericAlert';
import CustomLogoutAlert from '../shared/CustomLogoutAlert';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { generateRandomId, internetStatusHandler } from '../../utilities/Methods';

export default class SingleAnimalPreview extends Component {
  constructor(props) {
    super(props);
    this.pressed = false;
    this.state = {
      page: 0,
      selectedType: '',
      selectedHealth: '',
      selectedDisease: '',
      selectedPic: 'null',
      selectedGender: '',
      selectedWeight: '',
      selectedPhysique: '',
      selectedAge: '',
      selectedBreed: '',
      selectedTag: '',
      selectedPrice: '',
      btnEnabled: false,
      data: [],
      farmer: '',
      loading: false,
      image: '',
      editItemIndex: -1,
      isEditFlow: false,
      alertPresent: false,
      vaccinationResult: [],
    };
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

  onPressAlertPositiveButton = () => {
    this.setState({alertPresent: false});
    logoutUser(this.props.navigation);
  };
  componentDidMount() {
    const {navigation} = this.props;

    navigation.setParams({
      cartCounter: this.props.cart.totalItems,
    });
    navigation.setParams({
      handleCheckout: () =>
        this.props.navigation.navigate('Checkout', {farmer: this.state.farmer}),
      handleLogout: () => this.setState({alertPresent: true}),

      // navigate("AddFarmer3", { show: true })
    });

    this.setState({
      selectedType: this.props.route.params.type,
      selectedHealth: this.props.route.params.health,
      selectedPic: this.props.route.params.pic,
      selectedGender: this.props.route.params.gender,
      selectedWeight: this.props.route.params.weight,
      selectedPhysique: this.props.route.params.physique,
      vaccinationResult: this.props.route.params.vaccinationResult,

      selectedBreed: this.props.route.params.breed,
      selectedTag: this.props.route.params.tag,
      // selectedPrice: navigation.getParam('price', ''),
      selectedAge: this.props.route.params.age,
      farmer: this.props.route.params.farmer,
      selectedDisease: this.props.route.params.disease,
      isEditFlow: this.props.route.params.isEditFlow,
      editItemIndex: this.props.route.params.onEditItemIndex,
    });
    let disease = Object.assign({}, this.props.route.params.disease);
    let healthData = Object.assign({}, this.props.route.params.health);
    healthData.value == 'tick'
      ? (healthData.value = 'صحت مند')
      : (healthData.value = 'بیمار');
    let genderData = Object.assign({}, this.props.route.params.gender);
    switch (genderData.value) {
      case 'male':
        genderData.value = 'نر';
        break;
      case 'female':
        genderData.value = 'مادہ';
        break;
      case 'cast':
        genderData.value = 'خصی';
        break;
      case 'herm':
        genderData.value = 'ہیجڑا';
        break;
    }
    var typeData = Object.assign({}, this.props.route.params.type);
    switch (typeData.value) {
      case 'goat':
        typeData.value = 'بکرا';
        break;
      case 'sheep':
        typeData.value = 'بھیڑ';
        break;
      case 'cow':
        typeData.value = 'گائے';
        break;
      case 'buffallo':
        typeData.value = 'گائے';
        break;
    }

    let breedData = Object.assign({}, this.props.route.params.breed);
    switch (breedData.value) {
      case 'tharee':
        breedData.value = 'تھاری';
        break;
      case 'sindhi':
        breedData.value = 'سندھی';
        break;
      case 'barbary':
        breedData.value = 'بارباری';
        break;
      case 'camori':
        breedData.value = 'کاموری';
        break;
    }
    if (disease == '') {
      var data = [
        {
          obj: typeData,
          name: strings('tag_animal.animal_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: this.props.route.params.pic,
          name: strings('tag_animal.animal_pic_title'),
          showValue: false,
          allowResize: false,
        },
        {
          obj: genderData,
          name: strings('tag_animal.gender_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: breedData,
          name: strings('tag_animal.animal_breed_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: this.props.route.params.age,
          name: strings('tag_animal.animal_weight_title'),
          showValue: true,
          allowResize: true,
        },

        {
          obj: healthData,
          name: strings('tag_animal.health_title'),
          showValue: true,
          allowResize: true,
        },
        {
          obj: this.props.route.params.physique,
          name: strings('tag_animal.physique_title'),
          showValue: false,
          allowResize: true,
        },

        {
          obj: this.props.route.params.weight,
          name: strings('tag_animal.weight_title'),
          showValue: true,
          allowResize: true,
        },
        // { obj: navigation.getParam('price'), name: strings('tag_animal.expected_price_title'), showValue: true },
        {
          obj: this.props.route.params.tag,
          name: strings('tag_animal.tag_title'),
          showValue: true,
          allowResize: true,
        },
      ];

      this.setState({data: data});
    } else {
      var data = [
        {
          obj: typeData,
          name: strings('tag_animal.animal_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: this.props.route.params.pic,
          name: strings('tag_animal.animal_pic_title'),
          showValue: false,
          allowResize: false,
        },
        {
          obj: genderData,
          name: strings('tag_animal.gender_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: breedData,
          name: strings('tag_animal.animal_breed_title'),
          showValue: true,
          allowResize: false,
        },
        {
          obj: this.props.route.params.age,
          name: strings('tag_animal.animal_weight_title'),
          showValue: true,
          allowResize: true,
        },

        {
          obj: healthData,
          name: strings('tag_animal.health_title'),
          showValue: true,
          allowResize: true,
        },
        {
          obj: this.props.route.params.disease,
          name: strings('tag_animal.health_title'),
          showValue: true,
          allowResize: true,
        },
        {
          obj: this.props.route.params.physique,
          name: strings('tag_animal.physique_title'),
          showValue: false,
          allowResize: true,
        },

        {
          obj: this.props.route.params.weight,
          name: strings('tag_animal.weight_title'),
          showValue: true,
          allowResize: true,
        },
        // { obj: navigation.getParam('price'), name: strings('tag_animal.expected_price_title'), showValue: true },
        {
          obj: this.props.route.params.tag,
          name: strings('tag_animal.tag_title'),
          showValue: true,
          allowResize: true,
        },
      ];
      this.setState({data: data});
    }
  }

  nextBtn() {
    if (!this.pressed) {
      this.pressed = true;
      this.setState({loading: true});
      let {
        farmer,
        selectedType,
        selectedHealth,
        selectedPic,
        selectedGender,
        selectedWeight,
        selectedPhysique,
        vaccinationResult,
        selectedAge,
        selectedBreed,
        selectedTag,
        selectedDisease,
      } = this.state;
      (async () => {
        const offlineImageObject=this.props.route.params.pic
        const uploadedPicture=this.props.route.params.uploadedPicture
        const netInfoState = await internetStatusHandler()
        if(netInfoState?.isInternetReachable){
          let data = {
            farmer_id: farmer.user_id,
            goat_age: selectedAge.value,
            goat_gender: selectedGender.value,
            goat_weight: selectedWeight.value,
            goat_type: selectedType.value,
            goat_tag_no: selectedTag.value,
            goat_fiziq: selectedPhysique.value,
            goat_breed: selectedBreed.value,
            goat_health: selectedHealth.value,
            // goat_image: selectedPic.uploadedImage,
            // goat_pic: selectedPic.icon,
            // goat_image: offlineImageObject,
            goat_image: uploadedPicture.uploadedImage,
            goat_pic: offlineImageObject,
            goat_disease: selectedDisease == '' ? '' : selectedDisease.value,
            vaccinations: vaccinationResult,
          };
          if (this.state.isEditFlow && this.state.editItemIndex != -1) {
            let datass = {
              oldObj: this.state.editItemIndex,
              newObj: data,
            };
            this.props.replaceItem(datass);
          } else {
            this.props.addToCart(data);
            this.props.addFarmer(farmer);
          }
          this.props.navigation.pop(2);
          this.props.navigation.navigate('Checkout', {
            bulk: this.props.route.params.bulk,
          });
          this.setState({loading: false});
        } else {
          let animalImageObject
          let animalOfflineId = generateRandomId();
          let animalInfoObjectForOffline;
          let data;
          let tag;
          if (selectedTag.value) {
             tag = selectedTag.value;
          } else {
           tag = '';
          }
          const agentId=await getValue(ASYNC_KEYS.AGENT_ID)
          const offline_data = await getValue(OFFLINE_GOAT_FOR_SYNC);
          var obj = JSON.parse(offline_data);
          const {navigation} = this.props;
          let disease = this.props.route.params.disease;
          if (obj == null) {
            obj = [];
          }
          const timestamp = Date.now();

          var destPath =
            RNFS.DocumentDirectoryPath + '/' + timestamp + '.png';
            animalImageObject={uri: 'file://data' + destPath}
            
            this.setState({loading: false});
            saveImageTo(timestamp, this.state.selectedPic.uri, destPath);
            this.setState({image: destPath});

          if (disease != '') {
            let {
              farmer,
              selectedType,
              selectedHealth,
              selectedPic,
              selectedGender,
              selectedWeight,
              selectedPhysique,
              selectedAge,
              selectedBreed,
              selectedTag,
              selectedDisease,
              vaccinationResult,
            } = this.state;

             data = {
              farmer_id: farmer.user_id,
              goat_age: selectedAge.value,
              goat_gender: selectedGender.value,
              goat_weight: selectedWeight.value,
              goat_type: selectedType.value,
              goat_tag_no: tag,
              goat_fiziq: selectedPhysique.value,
              goat_breed: selectedBreed.value,
              goat_health: selectedHealth.value,
              goat_pic: animalImageObject,
              goat_disease: selectedDisease.value,
              // timestamp: '',
              goat_image: timestamp + '.png',
              vaccinations: vaccinationResult,
            };
            animalInfoObjectForOffline = {
              goat_age: selectedAge.value,
              goat_gender: selectedGender.value,
              goat_weight: selectedWeight.value,
              // goat_type: selectedType.value,
              goat_type: selectedType.value,
              goat_tag_no: tag,
              goat_fiziq: selectedPhysique.value,
              goat_breed: selectedBreed.value,
              goat_health: selectedHealth.value,
              goat_image: "",
              goat_disease: selectedDisease.value,
              animal_offline_id:animalOfflineId ,
              vaccinations: vaccinationResult,
            };
          } else {
            let {
              farmer,
              selectedType,
              selectedHealth,
              selectedPic,
              selectedGender,
              selectedWeight,
              selectedPhysique,
              selectedAge,
              selectedBreed,
              selectedTag,
              selectedDisease,
              vaccinationResult,
            } = this.state;
             data = {
              farmer_id: farmer.user_id,
              goat_age: selectedAge.value,
              goat_gender: selectedGender.value,
              goat_weight: selectedWeight.value,
              goat_type: selectedType.value,
              goat_tag_no: tag,
              goat_fiziq: selectedPhysique.value,
              goat_breed: selectedBreed.value,
              goat_health: selectedHealth.value,
              // goat_pic: {uri: 'file://data' + destPath},
              goat_pic: animalImageObject,
              goat_disease: '',
              // timestamp: timestamp,
              goat_image: timestamp + '.png',
              vaccinations: vaccinationResult,
            };
             animalInfoObjectForOffline = {
              goat_age: selectedAge.value,
              goat_gender: selectedGender.value,
              goat_weight: selectedWeight.value,
              // goat_type: selectedType.value,
              goat_type: selectedType.value,
              goat_tag_no: tag,
              goat_fiziq: selectedPhysique.value,
              goat_breed: selectedBreed.value,
              goat_health: selectedHealth.value,
              goat_image: "",
              goat_disease: '',
              animal_offline_id:animalOfflineId ,
              vaccinations: vaccinationResult,
            };
          }
          let animalArray=[]
          animalArray.push(animalInfoObjectForOffline)
          let farmerAnimalObject={
            lot_offline_id: generateRandomId(),
            agent_id: agentId,
            animal_type: selectedType.value,
            total_animal: 1,
            village_id: farmer.selectedVillage || farmer.village_id,
            animals: animalArray,
            ...(farmer.user_id.includes('offline')
              ? { farmer_offline_id: farmer.user_id }
              : { farmer_id: farmer.user_id })
            // farmer_offline_id:farmer.user_id||farmer.offline_id
            // farmer_id: farmer.user_id||farmer.offline_id,
          }
          obj.push(data);
          if (this.state.isEditFlow && this.state.editItemIndex != -1) {
            let datass = {
              oldObj: this.state.editItemIndex,
              newObj: data,
            };
            // this.props.replaceItem(datass);
          } else {
            this.props.addToCart(data);
            this.props.addFarmer(farmer);
          }
          alert(strings('tag_animal.savedoffline'));
          this.props.navigation.goBack(null);
          this.props.navigation.goBack(null);
          this.props.navigation.pop(2);
          this.props.navigation.navigate('Checkout', {
            bulk: this.props.route.params.bulk,
            animalOfflineId,
            farmerAnimalObject,
            animalImageObject
          });
          this.setState({loading: false});
        }
      })();
    }
  }

  componentWillReceiveProps(nextProps) {
    console.log('reciev');
    if (this.props.cart.cart != nextProps.cart.cart) {
      this.props.navigation.setParams({
        cartCounter: nextProps.cart.totalItems,
      });
    }
    if (nextProps.data != this.props.data && nextProps.data.data != '') {
      this.onAddComplete(nextProps);
    }
  }

  FlatListItemSeparator = () => {
    return <View style={{height: 14}} />;
  };
  onAddComplete(props) {
    this.setState({loading: false});
    const {data, loading, error} = props.data;

    if (data.status == 201) {
      alert(strings('tag_animal.animal_added_successfully'));

      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
      this.props.navigation.goBack(null);
    } else {
      //alert(strings('errors.login_error'));
      alert(data.message);
    }
  }

  addViews(item, index) {
    return (
      <>
        {item?.obj != '' && (
          <View style={{...animalPreviewStyle_.flatListView}}>
            {
              <View
                style={{
                  ...animalPreviewStyle_.flatListInerView,
                  borderRadius: 5,
                  backgroundColor: '#F8F8F8',
                }}>
                <View
                  style={{
                    flexDirection: 'column',
                    flex: 1,
                    marginTop: normalize(5),
                    alignItems: 'flex-start',
                    marginStart: 4,
                    marginEnd: 4,

                    borderRadius: 5,
                    backgroundColor: '#F8F8F8',
                    paddingHorizontal: widthPercentageToDP(3),
                  }}>
                  <Text
                    style={[
                      animalPreviewStyle_.farmerNameText,
                      {textAlign: 'justify', color: 'black'},
                    ]}>
                    {item.name}
                  </Text>

                  {item.showValue && (
                    <Text
                      style={[
                        checkoutStyle_.farmerNameText,
                        {marginStart: 0, textAlign: 'justify', marginTop: 6},
                      ]}>
                      {item.obj.value}
                      {item.name == strings('tag_animal.weight_title')
                        ? 'کلو '
                        : ''}
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 5,
                    backgroundColor: '#F8F8F8',
                  }}>
                  <View
                    style={{
                      margin: 12,
                      paddingEnd: 6,
                      paddingStart: 6,
                      backgroundColor: item.allowResize
                        ? 'white'
                        : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    {item.obj.value == 'pic' || item.obj.uri? (
                      <Image
                        style={{
                          width: normalize(150),
                          height: normalize(150),
                          marginTop: normalize(5),
                          marginBottom: normalize(5),
                          borderRadius: 10,
                          borderWidth: 1,
                          borderColor: 'grey',
                        }}
                        resizeMode="contain"
                        // source={{isStatic: true, uri: item.obj.icon.uri}}
                        source={{ isStatic: true, uri: item.obj.uri || item.obj.icon.uri }}
                      />
                    ) : (
                      <View
                        style={{
                          backgroundColor: 'transparent',
                          alignSelf: 'center',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Image
                          resizeMode={item.allowResize ? 'contain' : 'cover'}
                          style={{
                            alignSelf: 'center',
                            justifyContent: 'center',
                            width: normalize(150),
                            height: normalize(150),
                            marginTop: normalize(5),
                            marginBottom: normalize(5),
                            borderRadius: 10,
                            borderWidth: 1,
                            borderColor: 'grey',
                          }}
                          source={
                            item?.name == 'نسل'
                              // ? {uri: item.obj.icon}
                              ? item.obj.icon
                              : item?.obj?.value == 'صحت مند'
                              ? require('../../assets/images/filledHealthy.png')
                              : item?.obj?.value == 'بیمار'
                              ? require('../../assets/images/filledUnHealthy.png')
                              : item.obj.icon
                          }
                        />
                      </View>
                    )}
                  </View>
                </View>
              </View>
            }

            {/* <View style={animalPreviewStyle_.flatListSeprator} /> */}
          </View>
        )}
      </>
    );
  }

  render() {
    return (
      <View style={checkoutStyle_.container}>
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
        <View style={farmerPreivewStyle_.titleContainer}>
          <Text style={farmerPreivewStyle_.checkoutTitle}>
            {strings('tag_animal.animal_summary_title')}
          </Text>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            marginBottom: normalize(12),
          }}>
          <View style={{flexDirection: 'column'}}>
            <View
              style={{
                ...checkoutStyle_.profileImageView,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <ImageLoad
                style={checkoutStyle_.avatar}
                source={{uri: this.state.farmer.profile_image}}
              />
              <Text style={[checkoutStyle_.farmerNameText]}>
                {this.state.farmer.username}
              </Text>
            </View>
            <View>
              <Text style={checkoutStyle_.checkoutText}>
                {strings('checkout.checkoutDetails')}
              </Text>
            </View>
            <FlatList
              data={this.state.data}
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
              <TouchableOpacity
                tyle={animalPreviewStyle_.remainingAmountContainer}
                onPress={() => this.nextBtn()}>
                <LinearGradient
                  colors={gradientColors}
                  style={{
                    ...HomeStyle_.remainingAmountGradient,
                    height: heightPercentageToDP(6),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <View style={HomeStyle_.remainingAmountHeader}>
                    <Image
                      style={{alignSelf: 'center'}}
                      source={require('../../assets/images/ic_cash_white_new.png')}
                    />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
        {this.state.loading && <Loader_ />}
      </View>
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
