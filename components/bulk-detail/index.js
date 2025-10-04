import {format, parseISO} from 'date-fns';
import React, {useEffect, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {height, width} from 'react-native-dimension';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {Icons} from '../../assets/images';
import {strings} from '../../locales/i18n';
import Avatar from '../../shared/avatar';
import {checkoutStyle_, farmerPreivewStyle_} from '../../styles/index';
import {fetchPost} from '../../utilities/APIManager';
import {AppColors} from '../../utilities/colors';
import {GET_FARMER_DETAIL_API, categoryImages} from '../../utilities/constants';
import {Loader_} from '../shared/index';
import styles from './styles';

export default function BulkDetail({navigation, route}) {
  const {farmer: farmerId, lotID} = route?.params;
  const [farmer, setFarmer] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [lotData, setLotData] = useState(null);
  const [amountData, setAmountData] = useState(null);
  useEffect(() => {
    setLoading(true);
    const unsubscribe = navigation.addListener('focus', () => {
      onGetFarmerDetails();
    });
    return unsubscribe;
  }, []);
  const onGetFarmerDetails = async () => {
    const data = {
      farmer_id: farmerId,
    };
    const response = await fetchPost(GET_FARMER_DETAIL_API, data);
    if (response && response.data) {
      setFarmer(response?.data);
      const lotDataTemp = response?.data?.lot.filter(
        item => item?.lot_id == lotID,
      );
      let totalAmount = 0;
      lotDataTemp[0]?.categories?.forEach(item => {
        totalAmount = totalAmount + Number(item.total_price);
      });
      let difference =
        parseInt(totalAmount) - parseInt(lotDataTemp[0]?.total_amount);
      let percentage = (difference / parseInt(totalAmount)) * 100;

      setAmountData({
        originalAmount: totalAmount,
        difference,
        percentage,
      });
      setLotData(...lotDataTemp);
    }
    setLoading(false);
  };
  const FarmerDetailContainer = ({
    Icon,
    value,
    numberOfLines,
    textStyle = {},
  }) => (
    <View style={[farmerPreivewStyle_.flatListView]}>
      <Image
        resizeMode="contain"
        style={farmerPreivewStyle_.imageIconStyle}
        source={Icon}
      />
      <View>
        <Text
          style={[styles.valueText, textStyle]}
          numberOfLines={numberOfLines}>
          {value}
        </Text>
      </View>
    </View>
  );
  const LotDetailContainer = ({icon, value, isDate = false}) => {
    return (
      <View style={styles.farmerWrapper}>
        <Image
          resizeMode="contain"
          style={[farmerPreivewStyle_.imageIconStyle]}
          source={icon}
        />
        <Text style={[farmerPreivewStyle_.listItemName]}>
          {isDate ? format(parseISO(value), 'MM/dd/yyyy') : value}
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
        {!isLoading && (
          <>
            <View style={styles.farmerDetailContainer}>
              <Text style={checkoutStyle_.farmerDetailTitle}>
                {strings('farmer_registration.title')}
              </Text>
              <Avatar
                source={{uri: farmer?.profile_image}}
                size={widthPercentageToDP(23)}
              />
              <View style={{marginTop: heightPercentageToDP(1.7)}} />
              <FarmerDetailContainer
                Icon={require('../../assets/images/farmer/ic_person_orange.png')}
                value={farmer?.username}
                numberOfLines={1}
              />
              <FarmerDetailContainer
                Icon={require('../../assets/images/farmer/ic_cnic_new.png')}
                value={farmer?.cnic}
              />
              <FarmerDetailContainer
                Icon={require('../../assets/images/farmer/ic_phone_new.png')}
                value={farmer?.phone}
                textStyle={{
                  color: AppColors.blue,
                  textDecorationLine: 'underline',
                }}
              />
              <FarmerDetailContainer
                Icon={require('../../assets/images/farmer/ic_home_new.png')}
                value={farmer?.address}
              />
            </View>

            <View style={styles.lotDetailTitle}>
              <Text style={checkoutStyle_.animalDetailTitle}>
                {strings('farmer_registration.animal_purchased_title')}
              </Text>
              <TouchableOpacity
                style={checkoutStyle_.tagBtn}
                onPress={() =>
                  navigation.navigate('LotTagList', {
                    lotID,
                    advance: lotData?.advance,
                  })
                }>
                <Image
                  source={Icons.addButton}
                  style={checkoutStyle_.addBtnIcon}
                  resizeMode="contain"
                />

                <Image
                  source={Icons.tag}
                  style={checkoutStyle_.tagBtnIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            {lotData && (
              <View style={styles.lotContainer}>
                <View style={styles.farmerDetail}>
                  <Avatar
                    source={{uri: lotData?.lot_image}}
                    size={widthPercentageToDP(23)}
                  />
                  <View>
                    <LotDetailContainer
                      icon={require('../../assets/images/payment/ic_calendar.png')}
                      value={lotData?.created_at}
                      isDate
                    />
                    <LotDetailContainer
                      icon={Icons.qr}
                      value={lotData?.lot_number}
                    />
                    <LotDetailContainer
                      icon={require('../../assets/images/animal_breed/ic_animalCount.png')}
                      value={`${lotData.total_animal} ${
                        lotData?.animal_type == 1
                          ? strings('tag_animal.goats')
                          : lotData?.animal_type == 2
                          ? strings('tag_animal.sheep')
                          : lotData?.animal_type == 3
                          ? strings('tag_animal.cow')
                          : strings('tag_animal.buffalo')
                      }`}
                    />
                  </View>
                </View>
                <View>
                  <View style={{marginTop: height(4)}} />
                  {lotData?.categories?.map((item, index) => {
                    return (
                      <View
                        style={[
                          styles.categoryContainer,
                          {
                            borderBottomWidth:
                              index + 1 === lotData?.categories?.length
                                ? 0
                                : width(0.5),
                          },
                        ]}>
                        <View style={styles.categoryTitleContainer}>
                          <Image
                            source={categoryImages[item.category_title]}
                            style={styles.categoryIcon}
                          />
                          <Text style={styles.totalLabel}>
                            کل تعداد{' '}
                            <Text style={styles.total}>
                              {item.total_aniaml}
                            </Text>
                          </Text>
                        </View>
                        <Text style={styles.priceLabel}>
                          Rs.{' '}
                          <Text style={styles.price}>{item?.total_price}</Text>
                        </Text>
                      </View>
                    );
                  })}
                </View>
                <View style={[styles.amountContainer, {marginRight: width(5)}]}>
                  <Text style={styles.amountLabel}>
                    {strings('farmer_details.total_amount')}
                  </Text>
                  <Text style={styles.priceLabel}>
                    Rs.{' '}
                    <Text style={styles.amount}>
                      {amountData?.originalAmount}
                    </Text>
                  </Text>
                </View>
                <View style={styles.amountContainer}>
                  <Text style={[styles.amountLabel]}>مطالبہ:</Text>
                  <View style={styles.requiredAmountContainer}>
                    <Text style={[styles.priceLabel, {color: AppColors.blue}]}>
                      Rs.{' '}
                      <Text style={[styles.amount, {color: AppColors.blue}]}>
                        {lotData.total_amount}
                      </Text>
                    </Text>
                    <Text style={styles.minus}>-</Text>
                  </View>
                </View>
                <View style={styles.differneceContaienr}>
                  <View
                    style={[
                      styles.profitBox,
                      {
                        backgroundColor:
                          amountData?.percentage >= 0
                            ? AppColors.darkGreen
                            : AppColors.red,
                      },
                    ]}>
                    <Text style={styles.percentageText}>
                      {amountData?.percentage.toFixed('2') ?? '0'}%
                    </Text>
                    <Image
                      source={
                        amountData?.percentage >= 0
                          ? require('../../assets/images/payment/ic_arrowUp.png')
                          : require('../../assets/images/payment/ic_arrowDown.png')
                      }
                    />
                  </View>
                  <Text
                    style={[
                      styles.priceLabel,
                      {
                        color:
                          amountData?.difference >= 0
                            ? AppColors.green
                            : AppColors.red,
                      },
                    ]}>
                    Rs.{' '}
                    <Text
                      style={[
                        styles.amount,
                        {
                          color:
                            amountData?.difference >= 0
                              ? AppColors.green
                              : AppColors.red,
                        },
                      ]}>
                      {amountData.difference}
                    </Text>
                  </Text>
                </View>
              </View>
            )}
            {lotData && (
              <View style={styles.advanceContianer}>
                <Text style={[styles.amountLabel, {color: AppColors.white}]}>
                  {' '}
                  کل رقم ادائیگی:
                </Text>
                <Text
                  style={[
                    styles.priceLabel,
                    {
                      color: AppColors.white,
                    },
                  ]}>
                  Rs.{' '}
                  <Text
                    style={[
                      styles.amount,
                      {
                        color: AppColors.white,
                      },
                    ]}>
                    {lotData?.advance}
                  </Text>
                </Text>
              </View>
            )}
            {lotData && lotData?.remaining_amount != '0' && (
              <TouchableOpacity
                disabled={lotData?.lot_status == 'rejected'}
                onPress={() => {
                  navigation.navigate('Payment', {
                    farmer: farmer,
                    lot: lotData,
                    onGoBack: () => {},
                  });
                }}
                style={[
                  styles.btn,
                  {opacity: lotData?.lot_status === 'rejected' ? 0.5 : 1},
                ]}>
                <Text style={styles.btnText}>رقم کی ادائیگی</Text>
              </TouchableOpacity>
            )}
          </>
        )}
      </ScrollView>
      {isLoading && <Loader_ />}
    </View>
  );
}
