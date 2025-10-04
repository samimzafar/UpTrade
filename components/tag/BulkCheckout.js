import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {totalSize} from 'react-native-dimension';

import {normalize} from '../../helpers/NormalizeSize';
import {useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchPost} from '../../utilities/APIManager';
import globals from '../../utilities/globals';
import {strings} from '../../locales/i18n';
import { ASYNC_KEYS, famerImagesBaseUrl } from '../../utilities/constants';
import { getValue } from '../../utilities/storageWrapper';
import { anonymousDp } from '../../utilities/images';

const CheckoutBulk = props => {
  let {categoryCount} = props;

  console.log(props.categoryCount?.totalPrice);
  let [date, setDate] = useState(props.date);
  const [imageOffline, setImageOffline] = useState();
  const [agent_id, setAgent_ID] = useState('');
  const [newFarmer, setNewFarmer] = useState();
  const [totalAmount, setTotalAmount] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const getUserAgentID = async () => {
    let key = await AsyncStorage.getItem('Agent_ID');
    setAgent_ID(key.toString());
    const singleCreatedFarmer=await getValue(ASYNC_KEYS.NEW_CREATED_FARMER)
    let freshFarmer=JSON.parse(singleCreatedFarmer);
    setNewFarmer(freshFarmer)
  };
  useEffect(() => {
    getUserAgentID();
    setImageOffline(props.imageOffline)
    let amount = 0;

    console.log('props?.mutalbaAmount' + props?.demand);
    if (props?.categoryCount?.A?.count > 0) {
      amount += categoryCount?.A?.price;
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
  }, [props]);

  const checkoutParent = advance => {
    setAdvanceAmount(advance);
    props.checkout(advance, totalAmount, agent_id);
  };

  function usePrevious(value) {
    const ref = useRef();
    console.log('value from ref:::', value);
    useEffect(() => {
      ref.current = value;
    }, [value]);
    return ref.current;
  }
  const {selectedType} = props;
  const prevSelectedType = usePrevious(selectedType?.value);
  console.log('prev type::', prevSelectedType);
  useEffect(() => {
    console.log('PREV SELECTED', prevSelectedType);
    console.log('current SELECTED', selectedType?.value);

    if (prevSelectedType !== selectedType?.value) {
      setAdvanceAmount(0);
    }
  }, [selectedType]);
  let imageUri;
  let farmerData;
  let renderSimpleImage;
  if (props.netInfoSatus) {
    if (props?.farmer) {
      imageUri = props?.farmer?.profile_image
      farmerData=props?.farmer
    } else {
      imageUri = famerImagesBaseUrl + newFarmer?.profile_image
      farmerData=newFarmer
    }
  } else {
    if (props?.farmer) {
      const userId = props.farmer.user_id
      if (!userId.includes('offline')) {
        renderSimpleImage = true
      }else{
        imageUri = props.farmer.profile_image
      }
      farmerData = props.farmer
    }else{
      imageUri = props.paramOfflineFarmerData?.profile_image?.uri
      farmerData=props.paramOfflineFarmerData
    }
  }
  return (
    <View style={{flex: 1}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.mainContainer}>
            <View style={styles.receiptContainer}>
              <View style={{flexDirection: 'row', marginTop: 15}}>
                <Image
                  style={styles.imageStyle}
                  source={renderSimpleImage ? anonymousDp : { uri: imageUri }}
                />
                <View style={{marginLeft: 15}}>
                  <View style={styles.generalDetailsContainer}>
                    <Image
                      resizeMode="contain"
                      style={styles.iconStyle}
                      source={require('../../assets/images/account/ic_person.png')}
                    />
                    <Text style={styles.generalDetailsText}>
                      {farmerData?.username || farmerData?.name}
                    </Text>
                  </View>

                  <View style={styles.generalDetailsContainer}>
                    <Image
                      resizeMode="contain"
                      style={styles.iconStyle}
                      source={require('../../assets/images/account/ic_cnic.png')}
                    />
                    <Text style={styles.generalDetailsText}>
                      {farmerData?.cnic}
                    </Text>
                  </View>
                  <View style={styles.generalDetailsContainer}>
                    <Image
                      resizeMode="contain"
                      style={styles.iconStyle}
                      source={require('../../assets/images/account/ic_telephone.png')}
                    />
                    <Text style={styles.generalDetailsText}>
                      {farmerData?.phone}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.mainContainer}>
            <View style={styles.receiptContainer}>
              <View style={{flexDirection: 'row', marginTop: 15}}>
                <Image
                  style={styles.imageStyle}
                  source={{uri: imageOffline?.uri}}
                />
                <View style={{marginLeft: 15, marginTop: 12}}>
                  <View style={{...styles.generalDetailsContainer}}>
                    <Image
                      resizeMode="contain"
                      style={styles.iconStyle}
                      source={require('../../assets/images/payment/ic_calendar.png')}
                    />
                    <Text style={styles.generalDetailsText}>{date}</Text>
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
            </View>
          </View>
          <View style={styles.detailsContainer}>
            <View>
              <View style={styles.minorDetailsContainer}>
                <Image
                  source={require('../../assets/images/payment/ic_calendar.png')}
                />
                <Text style={styles.generalDetailsText}> تاریخ</Text>
              </View>
              <TextInput
                value={date}
                style={styles.mutalbaInput}
                onChangeText={text => {
                  setDate(text);
                }}
                editable={false}
              />
            </View>

            <View>
              <View style={styles.minorDetailsContainer}>
                <Image
                  source={require('../../assets/images/payment/ic_totalAmount.png')}
                />
                <Text style={styles.generalDetailsText}>کل قیمت </Text>
              </View>
              <TextInput
                editable={false}
                value={'Rs. ' + parseInt(props?.demand)}
                style={styles.mutalbaInput}

                // value={String(mutalba)}
              />
            </View>

            <View>
              <View style={styles.minorDetailsContainer}>
                <Image source={require('../../assets/images/money.png')} />
                <Text style={styles.generalDetailsText}>ایڈوانس</Text>
              </View>
              <TextInput
                style={[
                  styles.mutalbaInput,

                  {
                    backgroundColor: 'white',
                    borderColor: '#E25A2A',
                    borderWidth: 1,
                  },
                ]}
                keyboardType="numeric"
                onChangeText={text => {
                  if (!(advanceAmount == 0 && text == '0')) {
                    checkoutParent(text);
                    setAdvanceAmount(text);
                  }
                }}
                value={advanceAmount}
                // value={String(mutalba)}
              />
            </View>
            <View style={{height: 50}} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
export default CheckoutBulk;
const styles = StyleSheet.create({
  imageStyle: {
    backgroundColor: 'gray',
    height: 90,
    width: 90,
    borderRadius: 100 / 2,
  },
  minorDetailsContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },

  detailsContainer: {paddingHorizontal: totalSize(3), marginTop: normalize(5)},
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
    fontSize: normalize(15),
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
    backgroundColor: '#F9F9F9',
    height: totalSize(5),
    textAlign: 'right',
    paddingLeft: totalSize(1.5),
    marginTop: totalSize(0.7),
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(14),
    color: '#000',
    borderWidth: 0.5,
    borderColor: 'grey',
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
