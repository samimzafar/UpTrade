import React, { useState} from 'react';
import {
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';

import {SearchInput_} from '../../components/shared/index';
import {strings} from '../../locales/i18n';
import {HomeStyle_, checkoutStyle_, CommonStyle_} from '../../styles/index';
import {normalize} from '../../helpers/NormalizeSize';
import ImageLoad from 'react-native-image-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {gradientOrange} from '../../utilities/colors';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { styles } from './styles';

const DashBoard = props => {
  const [searchName, setSearchName] = useState('');
  const addViews = (item, index) => {
    // console.log('item from home list of farmers  ', item);
    let date = item?.created_at.split(' ')[0].toString();
    let month = parseInt(new Date(date).getMonth()) + parseInt(1);

    return (
      <View style={{paddingVertical: heightPercentageToDP(1)}}>
        <View style={styles.renderItemTopContainer}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Image
              // source={require('../../assets/images/farmer/farmer_dummy.png')}
              source={{uri: item.farmer_image}}
              style={styles.renderFarmerImage}
              resizeMode="contain"
            />
            <Text style={styles.userName}>{item?.farmer_name}</Text>
          </View>
          <Text style={{color: '#B3B3B3', fontFamily: 'Roboto-Medium'}}>
            {new Date(date).getDate() +
              '-' +
              month +
              '-' +
              new Date(date).getFullYear()}
            {/* {"  "} {item?.status} */}
          </Text>
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={{...styles.bulkImageContainer}}>
            <View>
              <ImageLoad
                style={{
                  ...checkoutStyle_.goatAvatar,
                  borderColor: 'grey',
                  borderWidth: 1,
                }}
                source={{uri: item.lot_image}}
              />
            </View>
            <View style={styles.tagContainer}>
              <View
                style={{
                  height: normalize(81),
                  position: 'absolute',
                  bottom: 0,
                }}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Image source={require('../../assets/images/bulk/tag.png')} />
                  <Text style={styles.tagText}>{item?.lot_number}</Text>
                </View>
                <View style={styles.animalContainer}>
                  <Image
                    source={require('../../assets/images/bulk/animal.png')}
                  />
                  <Text style={styles.animalTitle}>
                    {item?.total_animal}{' '}
                    {item?.animal_type == 1
                      ? strings('tag_animal.goats')
                      : item?.animal_type == 2
                      ? strings('tag_animal.sheep')
                      : item?.animal_type == 3
                      ? strings('tag_animal.cow')
                      : strings('tag_animal.buffalo')}
                  </Text>
                </View>
                <View style={styles.amountContainer}>
                  <Text style={HomeStyle_.gradientButtonText}>
                    Rs. {item?.total_amount}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <Image
            source={
              item?.status == 'rejected'
                ? require('../../assets/images/closeCircle.png')
                : require('../../assets/images/checkCircle.png')
            }
            style={{
              width: widthPercentageToDP(6),
              height: widthPercentageToDP(6),
              alignSelf: 'center',
              alignItems: 'center',
            }}
          />
        </View>

        <View
          style={{
            ...CommonStyle_.listDivider,
            marginTop: heightPercentageToDP(4),
            marginBottom: -heightPercentageToDP(2),
          }}
        />
      </View>
    );
  };

  const FlatListItemSeparator = () => {
    return <View style={CommonStyle_.listDivider} />;
  };

  return (
    <View
      style={{
        backgroundColor: '#fff',
        flex: 1,
        width: widthPercentageToDP(100),
        alignSelf: 'center',
      }}>
      <View style={checkoutStyle_.container}>
        <View style={[HomeStyle_.container, {marginTop: 20}]}>
          <View
            style={[
              checkoutStyle_.titleContainer,
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingBottom: 10,
              },
            ]}>
            <Text style={[checkoutStyle_.checkoutTitle]}>ریوڑ کی فہرست</Text>
            <TouchableOpacity
              style={{alignSelf: 'center'}}
              onPress={props.hideShowModal}>
              <LinearGradient
                colors={gradientOrange}
                style={{
                  borderRadius: 6,
                }}>
                <View style={styles.topImageContainer}>
                  <Image
                    resizeMode="contain"
                    style={styles.addBtnImage}
                    source={require('../../assets/images/add_btn.png')}
                  />
                  <Image
                    resizeMode="contain"
                    style={{
                      width: normalize(15),
                      height: normalize(19),
                      alignSelf: 'center',
                      justifyContent: 'center',
                      transform: [{rotateY: '180deg'}],
                    }}
                    source={require('../../assets/images/ic_animalBulk.png')}
                  />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <View style={{alignItems: 'flex-start'}}>
            <SearchInput_
              label={''}
              errMessage=""
              autoCapitalize={'words'}
              autoCorrect={true}
              isValid={true}
              onChangeText={name => {
                setSearchName(name);
                props.searchBulk(name);
              }}
              onSubmitEditing={() => props.searchBulk(searchName)}
              value={searchName}
              maxLength={25}
              placeholder={strings('home.search_placeholder')}
            />
          </View>
        </View>
        <View>
          {props.isSearch ? (
            props.bulkSearchedList.length > 0 ? null : (
              <Text style={[HomeStyle_.farmerTextNotFound]}>
                {strings('errors.record_not_found')}
              </Text>
            )
          ) : null}
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{flexDirection: 'column', marginBottom: 10}}>
            <FlatList
              data={props.lotListing}
              showsHorizontalScrollIndicator={false}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View
                  style={{
                    flexDirection: 'column',
                    marginBottom: 15,
                    marginTop: index != 0 ? -8 : 0,
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      if (props.netInfoSatus) {
                        props.navigation.navigate('BulkDetail', {
                          farmer: item?.farmer_id,
                          fromFarmer: false,
                          lotID: item?.lot_id,
                        });
                      } else {
                        alert(strings('tag_animal.bulk_details_msg'));
                      }
                    }}>
                    {addViews(item, index)}
                  </TouchableOpacity>
                </View>
              )}></FlatList>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
export default DashBoard;
