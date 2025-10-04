import {format, parseISO} from 'date-fns';
import React, {useEffect, useState} from 'react';
import {FlatList, Image, Text, TouchableOpacity, View} from 'react-native';
import {height, totalSize, width} from 'react-native-dimension';
import {Icons} from '../../assets/images';
import {strings} from '../../locales/i18n';
import Avatar from '../../shared/avatar';
import {fetchGet} from '../../utilities/APIManager';
import {GET_LOT_DATA_LIST_API, categoryImages} from '../../utilities/constants';
import styles from './styles';
import {Loader_} from '../shared';
import {AppColors} from '../../utilities/colors';

const LotTagList = ({navigation, route}) => {
  const {lotID, advance} = route?.params;
  const [lotData, setLotData] = useState(null);
  const [lot, setLot] = useState([]);

  const [isLoading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const unsubscribe = navigation.addListener('focus', () => {
      getLotRecords();
    });
    return unsubscribe;
  }, []);
  const getLotRecords = async () => {
    const response = await fetchGet(`${GET_LOT_DATA_LIST_API}${lotID}`);
    if (response && response.data) {
      setLot(response?.data);
      setLotData(response?.data?.animals ?? []);
    }
    setLoading(false);
  };
  const HeaderCompoent = () => {
    return (
      <View>
        <Text style={styles.title}>
          {strings('farmer_registration.animal_purchased_title')}
        </Text>
        <View style={styles.animalDetailWrapper}>
          <Avatar source={{uri: lot?.lot_image}} size={totalSize(10)} />
          <View style={styles.animalDetail}>
            <View style={styles.tagTitleContainer}>
              <Image
                source={Icons.qr}
                resizeMode="contain"
                style={styles.icon}
              />
              <Text style={styles.tag}>{lot?.lot_number} </Text>
            </View>

            <View style={styles.tagTitleContainer}>
              <Image
                source={Icons.bulk}
                resizeMode="contain"
                style={styles.icon}
              />
              <Text style={styles.tag}>
                {lot?.total_animal ?? 0}{' '}
                {lot?.animal_type == 1
                  ? strings('tag_animal.goats')
                  : lot?.animal_type == 2
                  ? strings('tag_animal.sheep')
                  : lot?.animal_type == 3
                  ? strings('tag_animal.cow')
                  : strings('tag_animal.buffalo')}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.amountLabel}>
            {strings('farmer_details.payable_ammount')}
          </Text>

          <Text style={styles.rsLabel}>
            Rs.
            <Text style={styles.amount}> {advance}</Text>
          </Text>
        </View>
        <View>
          <Text style={styles.tagTitle}>
            {strings('farmer_details.tag_title')}.
          </Text>
        </View>
      </View>
    );
  };
  const _RenderTagsList = ({item, index}) => {
    return (
      <View style={styles.tagsContainer}>
        <Text style={styles.indexText}>{index + 1}. </Text>

        <View style={styles.tagDetail}>
          <View style={styles.tagImageContainer}>
            <Image
              source={categoryImages[item.goat_category]}
              style={styles.tagIcon}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.tagNumber} numberOfLines={1}>
            {item.goat_tag_no}
          </Text>
          <Text style={styles.tagNumber} numberOfLines={1}>
            {item.goat_breed}
          </Text>
        </View>
        <View style={styles.plusBtnContainer}>
          <Text style={styles.date} numberOfLines={1}>
            {format(parseISO(item.created_at), 'MM/dd/yyyy') ?? ''}
          </Text>
          {!item.goat_breed ? (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('HealtCheck', {goat_id: item.goat_id,isEdited:false})
              }>
              <Image
                source={Icons.plus}
                style={styles.pencilIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.penContainer}
              onPress={() =>
                navigation.navigate('HealtCheck', {goat_id: item.goat_id,isEdited:true})
              }>
              <Image
                source={Icons.pencil}
                style={styles.pencilIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };
  if (isLoading) return <Loader_ />;
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={lotData}
      contentContainerStyle={styles.contentContainerStyle}
      style={styles.container}
      renderItem={_RenderTagsList}
      ListHeaderComponent={HeaderCompoent}
      ListEmptyComponent={() => {
        return (
          lotData?.length === 0 &&
          !isLoading && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>کوئی ریکارڈ دستیاب نہیں۔</Text>
            </View>
          )
        );
      }}
    />
  );
};
export default LotTagList;
