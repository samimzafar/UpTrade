import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import {totalSize} from 'react-native-dimension';
import BulkReceiptRow from './BulkReceiptRow';

import {normalize} from '../../helpers/NormalizeSize';
import ImageLoad from 'react-native-image-placeholder';
import {useEffect} from 'react';
import {apiGetCall, axiosPost, fetchGet, fetchPost} from '../../utilities/APIManager';
import {
  ADD_BULK_LOT,
  ANIMAL_BUYING_RULES,
  ASYNC_KEYS,
  BASE_URL_TEST,
} from '../../utilities/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Loader_} from '../shared';
import {strings} from '../../locales/i18n';
import { addBulkLotDataForDbStore, addLotImageForDbStore, generateRandomId } from '../../utilities/Methods';
import { getValue, setValue } from '../../utilities/storageWrapper';

const BulkReceipt = props => {
  let {categoryCount} = props;
  const [btnDisable, setbtndisable] = useState(true);
  const [loading, setLoading] = useState(false);
  const [imageOffline, setImageOffline] = useState();
  const [agent_id, setAgent_ID] = useState();
  const [totalAmount, setTotalAmount] = useState(0);
  // const [buyingRules, setBuyingRules] = useState({
  //   acceptable_variance: '45',
  //   acceptable_variance_description:
  //     'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here',
  // });
  const [buyingRules, setBuyingRules] = useState();
  const getUserAgentID = async () => {
    let key = await AsyncStorage.getItem('Agent_ID');
    setAgent_ID(key.toString());
  };
  const getBuyingRulesData = async () => {
    setLoading(true)
    if (props.netInfoSatus) {
      try {
        const buyRulesResponse = await apiGetCall(ANIMAL_BUYING_RULES);
        if (buyRulesResponse?.status === "success") {
          const { data } = buyRulesResponse.payload;
          await setValue(ASYNC_KEYS.BUY_RULES_PERCENTAGE, data.acceptable_variance);
          setBuyingRules(data.acceptable_variance)
          setLoading(false)
        }
      } catch (error) {
        console.log("🚀 ====> getBuyingRulesData API  ~ catch:", error)
        setLoading(false)
      }
    } else {
      const buyRulesPercentage = await getValue(ASYNC_KEYS.BUY_RULES_PERCENTAGE);
      setBuyingRules(buyRulesPercentage)
      setLoading(false)
    }
  }

  useEffect(() => {
    getUserAgentID()
    setImageOffline(props.imageOffline)
    getBuyingRulesData()
    let amount = 0;

    console.log('props?.categoryCount', props?.categoryCount);
    if (props?.categoryCount?.A?.count > 0) {
      amount += categoryCount.A.price;
    }
    if (props?.categoryCount?.B?.count > 0) {
      amount += categoryCount?.B?.price;
    }
    if (props?.categoryCount?.C?.count > 0) {
      amount += categoryCount?.C?.price;
    }
    if (props?.categoryCount?.D?.count > 0) {
      amount += categoryCount?.D?.price;
    }
    setTotalAmount(amount);
    if (props.isProfit) {
      setbtndisable(false);
    } else {
      // if (parseInt(buyingRules?.acceptable_variance) < props.percentage) {
      if (parseInt(buyingRules) < props.percentage) {
        setbtndisable(true);
      } else setbtndisable(false);
    }
  }, [props]);
  const addBulk = async () => {
    try {
      setLoading(true);
      let selectedCategory = [];
      if (props.categoryCount?.A.count > 0) {
        let object = {
          id: props.categoryCount?.A?.id,
          total_animal: props.categoryCount?.A?.count,
          total_price: props.categoryCount?.A?.price,
        };
        selectedCategory.push(object);
      }
      if (props.categoryCount?.B.count > 0) {
        let object = {
          id: props.categoryCount?.B?.id,
          total_animal: props.categoryCount?.B?.count,
          total_price: props.categoryCount?.B?.price,
        };
        selectedCategory.push(object);
      }
      if (props.categoryCount?.C.count > 0) {
        let object = {
          id: props.categoryCount?.C?.id,
          total_animal: props.categoryCount?.C?.count,
          total_price: props.categoryCount?.C?.price,
        };
        selectedCategory.push(object);
      }
      if (props.categoryCount?.D.count > 0) {
        let object = {
          id: props.categoryCount?.D?.id,
          total_animal: props.categoryCount?.D?.count,
          total_price: props.categoryCount?.D?.price,
        };
        selectedCategory.push(object);
      }
      // console.log('selectedCategory:::', selectedCategory);
      let selectedBreed = [];
      props.selectedBreedBulk?.selectedAnimals.forEach(element => {
        if (element?.count > 0) {
          let object = {id: element?.id, total_animal: element?.count};
          selectedBreed.push(object);
        }
      });
      let lot = {breed: selectedBreed, category: selectedCategory};
      const singleCreatedFarmer=await getValue(ASYNC_KEYS.NEW_CREATED_FARMER)
      const freshFarmer=JSON.parse(singleCreatedFarmer);
      const OfflineFarmerId=generateRandomId()
      let data = {
        agent_id: agent_id,
        // farmer_id: props.farmer?.user_id,
        animal_type: props.animalCategoryID,
        village_id: props.farmer?.village_id|| 5,
        total_animal: String(props.selectedBreedBulk?.animalHeadCount),
        demand_amount: parseInt(props?.demand),
        total_amount: parseInt(totalAmount),
        advance: parseInt(props.advance),
        image_url: props.selectedPic?.uploadedImage == undefined ? null : props.selectedPic?.uploadedImage,
        status: 'rejected',
        comments: props.comment,
        lot: lot,
      };
      if(props.netInfoSatus){
        data = {
          ...data,
          farmer_id: props.farmer?.user_id || freshFarmer?.user_id
        };
        console.log('DATA FROM DATA', data);
        let response = await fetchPost(ADD_BULK_LOT, data);
        if (response.status == 201) {
          console.log('Bulk Added Response::', response);
          props.getFarmerDetail(freshFarmer?.user_id);
          setLoading(false);
          setTimeout(() => {
            props.navigation.navigate("Home");
          }, 1000);
        } else {
          // console.log('Bulk Added Response Fail::', props.navigation);
          // props.navigation.goBack();
          setLoading(false);
        }
      }else{
        const lotOfflineId = generateRandomId();
        data = {
          ...data,
          lot_offline_id: lotOfflineId,
          ...(props.farmer?.user_id
            ? props.farmer.user_id.includes('offline')
              ? { farmer_offline_id: props.farmer.user_id }
              : { farmer_id: props.farmer.user_id }
            : { farmer_offline_id: props.paramFarmerId })
        };
        await addBulkLotDataForDbStore(data)
        await addLotImageForDbStore(props.imageOffline, lotOfflineId)
        alert(strings('bulk_reciepts.saved_successfully'));
        setTimeout(() => {
          props.navigation.navigate('Home');
          setLoading(false);
        }, 3000);
      }
    } catch (error) {
      console.log('Catch Fail', error);
      setLoading(false);
    }
  };
  const onCrossPress = async () => {
    props.onConfirmReceipt(false);
    addBulk();
  };
  return (
    <View style={{flex: 1}}>
      <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
        <View style={styles.mainContainer}>
          <View style={styles.receiptContainer}>
            <View style={{flexDirection: 'row', marginTop: 15}}>
              <Image
                style={{
                  backgroundColor: 'gray',
                  height: 100,
                  width: 100,
                  borderRadius: 100 / 2,
                }}
                // source={{uri: props.selectedPic?.icon?.uri}}
                source={{uri: imageOffline?.uri}}
              />
              <View style={{marginLeft: 15}}>
                <View style={styles.generalDetailsContainer}>
                  <Image
                    resizeMode="contain"
                    style={styles.iconStyle}
                    source={require('../../assets/images/payment/ic_calendar.png')}
                  />
                  <Text style={styles.generalDetailsText}>{props.date}</Text>
                </View>
                <View style={styles.generalDetailsContainer}>
                  <Image
                    resizeMode="contain"
                    style={styles.iconStyle}
                    source={require('../../assets/images/animal_breed/ic_animalCount.png')}
                  />
                  <Text style={styles.generalDetailsText}>
                    {props.selectedBreedBulk?.animalHeadCount}{' '}
                    {props?.selectedType?.value?.toLowerCase() == 'goat'
                      ? strings('tag_animal.goats')
                      : props?.selectedType?.value?.toLowerCase() == 'sheep'
                      ? strings('tag_animal.sheep')
                      : props?.selectedType?.value?.toLowerCase() == 'cow'
                      ? strings('tag_animal.cow')
                      : strings('tag_animal.buffalo')}
                  </Text>
                </View>
              </View>
            </View>

            {
              categoryCount.A.count > 0 && (
                <BulkReceiptRow
                  amount={categoryCount.A.price}
                  tadad={categoryCount.A.count}
                  category={'A'}
                />
              )
              // <View style={styles.border} />
            }
            {categoryCount.B.count > 0 && (
              <BulkReceiptRow
                amount={categoryCount.B.price}
                tadad={categoryCount.B.count}
                category={'B'}
              />
            )}
            {categoryCount.C.count > 0 && (
              <BulkReceiptRow
                amount={categoryCount.C.price}
                tadad={categoryCount.C.count}
                category={'C'}
              />
            )}
            {categoryCount.D.count > 0 && (
              <BulkReceiptRow
                amount={categoryCount.D.price}
                tadad={categoryCount.D.count}
                category={'D'}
              />
            )}
            <View style={{paddingRight: normalize(15)}}>
              <View style={styles.flexRowBetween}>
                <Text style={styles.kulRaqamText}>کل قیمت: </Text>
                <Text style={styles.kulRaqamText}>
                  <Text style={styles.rsText}>Rs. </Text>
                  {parseInt(totalAmount)}
                </Text>
              </View>

              <View style={styles.flexRowBetween}>
                <Text
                  style={{
                    position: 'absolute',
                    right: -20,
                    fontSize: 20,
                    color: '#707070',
                  }}>
                  {' '}
                  -{' '}
                </Text>
                <Text style={styles.mutalbaTextBlue}>مطالبہ: </Text>
                <Text style={styles.mutalbaTextBlue}>
                  <Text style={styles.rsText}>Rs. </Text>
                  {parseInt(props.demand)}
                </Text>
              </View>

              <View style={styles.flexRowBetween}>
                <Text></Text>
                <View style={styles.borderSmall} />
              </View>

              <View style={styles.flexRowBetween}>
                <View
                  style={[
                    styles.profitBox,
                    {
                      backgroundColor: props.isProfit ? 'green' : 'red',
                    },
                  ]}>
                  <Text style={styles.percentageText}>
                    {' '}
                    {props?.percentage > 1000 ? '1000+' : props.percentage} %
                  </Text>
                  <Image
                    source={
                      props.mutalbaAmount.isProfit
                        ? require('../../assets/images/payment/ic_arrowUp.png')
                        : require('../../assets/images/payment/ic_arrowDown.png')
                    }
                  />
                </View>
                <Text
                  style={[
                    styles.finalAmount,
                    {color: props.isProfit ? 'green' : 'red'},
                  ]}>
                  <Text style={styles.rsText}>Rs. </Text>
                  {props.difference}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.TotalContainer}>
            <Text style={styles.totalAmount}> کل رقم ادائیگی:</Text>

            <View style={styles.flexRow}>
              <Text style={styles.totalAmount}> {props.demand} </Text>
              <Text style={{color: 'white', marginRight: 10}}>Rs.</Text>
            </View>
          </View>
        </View>
        <View style={{height: 200}} />
      </ScrollView>
      <View style={styles.btnView}>
        <TouchableOpacity style={styles.redBtn} onPress={onCrossPress}>
          <Image source={require('../../assets/images/ic_cross.png')} />
        </TouchableOpacity>

        <TouchableOpacity
          // disabled={btnDisable}
          onPress={() => {
            btnDisable
              ? Alert.alert(
                  '',
                  'Deal is in loss, try negotiating a better price!',
                )
              : props.onConfirmReceipt(true);
          }}
          style={[
            styles.greenBtn,
            {backgroundColor: btnDisable ? '#A9B2A8' : '#32CB27'},
          ]}>
          <Image source={require('../../assets/images/ic_tick.png')} />
        </TouchableOpacity>
      </View>
      {loading ? <Loader_ /> : null}
    </View>
  );
};

export default BulkReceipt;

const styles = StyleSheet.create({
  rsText: {fontSize: normalize(12)},
  finalAmount: {
    // marginRight: 20,
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(16),
    color: '#32CB27',
  },
  iconStyle: {height: 20, width: 23},
  generalDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  generalDetailsText: {
    marginLeft: 10,
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
    color: '#707070',
  },
  mainContainer: {
    paddingHorizontal: totalSize(2.5),
    flex: 1,
    backgroundColor: 'white',
  },
  title: {
    fontSize: totalSize(2.5),
    alignSelf: 'flex-start',
    fontWeight: 'bold',
    marginTop: totalSize(1.5),
  },
  subTitle: {
    fontSize: totalSize(2),
    alignSelf: 'flex-start',
    fontWeight: 'bold',
    marginTop: totalSize(2),
  },
  receiptContainer: {
    backgroundColor: '#F6F6F6',
    paddingHorizontal: totalSize(2),
    borderRadius: normalize(4),
    marginTop: normalize(25),
    paddingBottom: normalize(15),
  },
  kulTadadText: {
    marginTop: totalSize(4),
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: totalSize(2),
  },
  border: {
    borderBottomWidth: 1,
    borderColor: '#E2E2E2',
    width: '100%',
    // alignSelf: 'center',
    marginTop: 10,
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: totalSize(1),
  },
  mutalbaTextBlueRight: {
    fontWeight: 'bold',
    color: '#2699FB',
  },
  mutalbaTextBlue: {
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(16),
    color: '#2699FB',
    marginLeft: 3,
  },
  kulRaqamText: {
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(16),
    color: '#707070',
    marginTop: 12,
    marginLeft: 3,
  },
  borderSmall: {
    borderWidth: 0.4,
    borderColor: '#B3B3B3',
    width: normalize(108),
    marginRight: -10,
    // color: '#B3B3B3'
  },
  TotalContainer: {
    marginTop: totalSize(2),
    backgroundColor: '#EFEFEF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: totalSize(1),
    height: totalSize(5.5),
    backgroundColor: '#E25A2A',
    borderRadius: totalSize(0.5),
  },
  totalAmount: {
    fontSize: normalize(16),
    color: 'white',
    fontFamily: 'Roboto-Medium',
  },
  profitBox: {
    borderRadius: totalSize(0.3),
    marginRight: totalSize(1),
    backgroundColor: '#32CB27',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: normalize(5),
    height: 25,
  },
  percentageText: {
    color: 'white',
    fontWeight: 'bold',
  },
  flexRowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: totalSize(1),
  },
  mutalbaInput: {
    backgroundColor: '#EFEFEF',
    height: totalSize(5),
    textAlign: 'right',
    paddingLeft: totalSize(1.5),
    marginTop: totalSize(0.7),
  },
  subText: {
    alignSelf: 'flex-start',
    fontSize: totalSize(2.5),
    fontSize: totalSize(2),
    color: '#E25A2A',
    marginTop: totalSize(2),
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    // marginBottom: totalSize(3),
    // marginTop: totalSize(1.5),
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    // borderColor: "#F9E1D8",
    height: 125,
    width: '100%',
    backgroundColor: 'white',
    borderTopRightRadius: 22,
    borderTopLeftRadius: 22,
    position: 'absolute',
    bottom: 0,
    paddingBottom: normalize(30),
  },
  redBtn: {
    paddingHorizontal: totalSize(6),
    paddingVertical: totalSize(1.4),
    backgroundColor: '#D41B1B',
    borderRadius: totalSize(3),
  },
  greenBtn: {
    paddingHorizontal: totalSize(6),
    paddingVertical: totalSize(1.4),
    backgroundColor: '#32CB27',
    borderRadius: totalSize(3),
  },
});
