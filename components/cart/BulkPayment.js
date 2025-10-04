import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {height, totalSize} from 'react-native-dimension';
import TotalPaymentContainer from './TotalPaymentContainer';
import LinearGradient from 'react-native-linear-gradient';

import {normalize} from '../../helpers/NormalizeSize';
import {tagAnimal_} from '../../styles';
import {useEffect} from 'react';
import {heightPercentageToDP, widthPercentageToDP} from 'react-native-responsive-screen';
import globals from '../../utilities/globals';

const BulkPayment = props => {
  const [mutalba, setMutalba] = useState(0);
  const [comment, setComment] = useState('');
  const [difference, setDifference] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [color, setColor] = useState('#32CB27');
  let amonutRef = React.createRef();

  // useEffect(() => {
  //   setAutoFocus(true);
  // }, []);
  useEffect(() => {
    console.log('props of bulk::', props?.swiperIndex);
    if (props?.swiperIndex == 2) {
      // alert('ok');
      amonutRef.current.focus();
    } else {
      amonutRef.current.blur();
    }
    let amount = 0;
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
  }, [props]);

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
      setMutalba(0);
      setPercentage(0);
      setDifference(0);
    }
  }, [selectedType]);

  function calculatePercentage(mutalba) {
    let paymentDifference = parseInt(totalAmount) - parseInt(mutalba);
    let flag = true;
    if (paymentDifference < 0) {
      flag = false;
      setColor('#D41B1B');
    } else {
      setColor('#32CB27');
      flag = true;
    }
    if (paymentDifference < 0) paymentDifference = paymentDifference * -1;
    setDifference(parseInt(paymentDifference));
    let paymentPercentage = (paymentDifference / parseInt(totalAmount)) * 100;
    paymentPercentage = paymentPercentage.toFixed(2);
    setPercentage(paymentPercentage);
    props.onConfirmPayment(
      parseInt(mutalba),
      flag,
      paymentPercentage,
      parseInt(paymentDifference),
      comment
    );
  };

  let {categoryCount} = props;
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}>
      <View
        style={{
          paddingHorizontal: normalize(20),
          backgroundColor: 'white',
        }}>
        <Text style={tagAnimal_.labelText}>ریوڑ کی تفصیلات</Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 30}}>
        <View style={styles.mainContainer}>
          <View style={styles.mutalbaView}>
            <Image
              source={require('../../assets/images/money.png')}
              style={styles.mutalbaImg}
            />
            <Text
              style={{
                ...styles.mutalbaText,
                color: '#E25A2A',
                fontFamily: 'Roboto-Bold',
              }}>
              مطالبہ
            </Text>
          </View>

          <TextInput
            ref={amonutRef}
            onSubmitEditing={() => {
              amonutRef.current.blur();
            }}
            style={{
              ...styles.mutalbaInput,
              backgroundColor: '#fff',
              fontSize: 23,

              fontFamily: 'Roboto-Bold',
              borderColor: '#E25A2A',
              borderWidth: 1.5, // borderWidth: mutalba.toString()?.length > 0 && 1,
              color: '#E25A2A',
            }}
            onChangeText={text => {
              if (!(mutalba.length == 0 && text == '0')) {
                setMutalba(text);
                calculatePercentage(text);
              }
            }}
            placeholder="Rs. "
            value={mutalba}
            keyboardType="numeric"
            placeholderTextColor={'#E25A2A'}
            maxLength={9}
          />
          {categoryCount.A.count > 0 && (
            <TotalPaymentContainer
              total={categoryCount.A.price}
              quantity={categoryCount.A.count}
              category={'A'}
            />
          )}
          {categoryCount.B.count > 0 && (
            <TotalPaymentContainer
              total={categoryCount.B.price}
              quantity={categoryCount.B.count}
              category={'B'}
            />
          )}
          {categoryCount.C.count > 0 && (
            <TotalPaymentContainer
              total={categoryCount.C.price}
              quantity={categoryCount.C.count}
              category={'C'}
            />
          )}
          {categoryCount.D.count > 0 && (
            <TotalPaymentContainer
              total={categoryCount.D.price}
              quantity={categoryCount.D.count}
              category={'D'}
            />
          )}

          <View style={styles.TotalContainer}>
            <View style={styles.flexRow}>
              <Image
                style={{
                  width: 26,
                  height: 26,
                  marginBottom: 4,
                  tintColor: '#E25A2A',
                }}
                source={require('../../assets/images/ic_animalBulk.png')}
              />
              <Text
                style={{
                  fontFamily: 'Roboto-Bold',
                  fontSize: normalize(23),
                  color: '#E25A2A',
                }}>
                {' '}
                {categoryCount?.A?.count +
                  categoryCount?.B?.count +
                  categoryCount?.C?.count +
                  categoryCount?.D?.count}
              </Text>
            </View>
            <View style={styles.flexRow}>
              <Text style={{...styles.totalAmount, color: '#E25A2A'}}>
                {parseInt(totalAmount)}
              </Text>
              <Text
                style={{
                  color: '#E25A2A',
                  fontFamily: 'Roboto-Medium',
                  fontSize: 14,
                }}>
                {' '}
                Rs.
              </Text>
            </View>
          </View>

          <View style={styles.flexRowBetween}>
            <Text style={styles.kulRaqamText}>{'کل قیمت: '}</Text>
            <Text style={[styles.kulRaqamText, {marginRight: 22}]}>
              <Text
                style={{
                  fontFamily: 'Roboto-Medium',
                  fontSize: 16,
                  color: '#000',
                }}>
                Rs.
              </Text>
              {parseInt(totalAmount)}
            </Text>
          </View>

          <View style={styles.flexRowBetween}>
            <Text style={styles.mutalbaTextBlue}>مطالبہ:</Text>
            <Text style={styles.mutalbaTextBlue}>
              <Text
                style={{
                  fontFamily: 'Roboto-Bold',
                  fontSize: 25,
                  color: '#707070',
                }}>
                {' '}
                -{' '}
              </Text>
              <Text
                style={{
                  fontFamily: 'Roboto-Medium',
                  fontSize: 16,
                  marginRight: 10,
                  color: '#000',
                }}>
                Rs.{' '}
              </Text>

              {mutalba.toString().length < 1
                ? 0
                : mutalba.toString().length > 15
                ? mutalba.toString().slice(0, 14) + '+'
                : mutalba}
            </Text>
          </View>

          <View style={{
            flexDirection: 'row',
            marginTop: normalize(15),
            alignSelf: 'flex-end'
          }}
          >
            <View style={{
                borderTopWidth: 0.5,
                width: widthPercentageToDP(25),
                alignSelf: 'flex-start'
              }}
            />
          </View>

          <View style={[styles.flexRowBetween, {marginTop: 8}]}>
            <View
            style={{flexDirection:"row",alignItems:"center"}}
            >
            <View style={{...styles.profitBox, backgroundColor: color}}>
              <Text style={styles.percentageText}>
                {mutalba.toString().length < 1
                  ? 0
                  : percentage > 1000
                  ? '1000+'
                  : percentage}
                %
              </Text>
              <Image
                source={
                  color == '#32CB27'
                    ? require('../../assets/images/payment/ic_arrowUp.png')
                    : require('../../assets/images/payment/ic_arrowDown.png')
                }
              />
            
              
              </View>
              <Image
              style={{width:widthPercentageToDP(7),height:widthPercentageToDP(7),
              paddingHorizontal:widthPercentageToDP(5)
              }}
              resizeMode="contain"
                source={
                  color == '#32CB27'
                    ? require('../../assets/images/thumbsUp.png')
                    : require('../../assets/images/thumbsDown.png')
                }
              />
            </View>

            <Text style={[styles.finalAmount, {color: color}]}>
              Rs.{' '}
              {mutalba.toString().length < 1
                ? 0
                : difference.toString().length > 15
                ? difference.toString().slice(0, 14) + '+'
                : difference}
            </Text>
          </View>
          <Text style={styles.subText}>آپ کی رائے/ کامنٹ</Text>

          <TextInput
            style={{
              ...styles.mutalbaInput,
              backgroundColor: '#fff',
              fontSize: widthPercentageToDP(4.5),
              fontFamily: 'Roboto-Regular',
            }}
            onChangeText={text => {
              setComment(text);
            }}
            value={comment}
            placeholder="آپ کی رائے"
            placeholderTextColor={'#000'}
            returnKeyType="done"
            keyboardType="default"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default BulkPayment;

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: totalSize(2.5),
    flex: 1,
    backgroundColor: 'white',
  },
  titleText: {
    alignSelf: 'flex-start',
    marginTop: totalSize(3),
    fontSize: totalSize(2.5),
  },
  subText: {
    alignSelf: 'flex-start',
    fontSize: normalize(15),

    color: '#E25A2A',
    marginTop: totalSize(2),
  },
  mutalbaView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: totalSize(3),
  },
  mutalbaText: {
    fontSize: normalize(15),
    color: '#707070',
    marginLeft: totalSize(1),
  },
  mutalbaInput: {
    backgroundColor: 'white',
    // height: totalSize(5),
    textAlign: 'right',
    paddingLeft: totalSize(1.5),
    marginTop: totalSize(0.7),
    color: '#000',
    borderColor: 'grey',
    borderWidth: 0.5,
  },
  mutalbaImg: {
    width: normalize(35),
    height: normalize(20),
  },
  flexRow: {
    flexDirection: 'row',
    // justifyContent: 'center',
    alignItems: 'flex-end',
    // backgroundColor: '#D41B1B'
  },
  TotalContainer: {
    marginTop: totalSize(2),
    backgroundColor: '#EFEFEF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: totalSize(2),
    height: totalSize(5.5),
    // backgroundColor: '#E25A2A',
    // borderRadius: totalSize(0.5),
    borderColor: '#E25A2A',
    borderWidth: 1.5,
  },
  totalAmount: {
    fontFamily: 'Roboto-Bold',

    fontSize: 20,
    color: 'white',
  },
  kulRaqam: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: totalSize(2),
  },
  kulRaqamText: {
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(20),
    color: '#707070',
    marginTop: normalize(10),
  },
  finalAmount: {
    marginRight: 20,
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(20),
    color: '#32CB27',
  },
  linearGradient: {
    height: totalSize(0.5),
    marginTop: totalSize(1),
  },
  profitBox: {
    borderRadius: totalSize(0.4),
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#32CB27',
    // height: normalize(28),
    height:widthPercentageToDP(8),
    // width: normalize(60),
    paddingHorizontal: widthPercentageToDP(3.5),
    flexDirection: 'row',
  },
  percentageText: {
    color: 'white',
    fontWeight: 'bold',
    marginRight: 3,
  },
  flexRowBetween: {
    flexDirection: 'row',

    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: normalize(15),
  },
  mutalbaTextBlueRight: {
    fontWeight: 'bold',
    marginRight: totalSize(1),
    color: '#2699FB',
    // marginRight: totalSize(3)
  },
  mutalbaTextBlue: {
    fontFamily: 'Roboto-Medium',
    fontSize: normalize(20),
    // marginRight: totalSize(1),
    color: '#2699FB',
  },
  border: {
    borderTopWidth: 0.5,
    width: normalize(120),
    marginRight: totalSize(1),
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E79D30',
    marginTop: totalSize(3),
    width: '87%',
    alignSelf: 'center',
    marginBottom: totalSize(4.3),
    paddingVertical: totalSize(1.3),
    borderRadius: totalSize(3),
  },
});
