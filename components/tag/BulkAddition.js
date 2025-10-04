import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {width, height, totalSize} from 'react-native-dimension';
import BulkAddContainer from './BulkAddContainer';
import InfoModal from './InfoModal';
import {useRef} from 'react';
import CenterModal from '../Modal/CenterModal';
import {normalize} from '../../helpers/NormalizeSize';
import {tagAnimal_} from '../../styles';
import {strings} from '../../locales/i18n';
import {useEffect} from 'react';
function usePrevious(value) {
  const ref = useRef();
  console.log('value from ref:::', value);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
const BulkAddition = props => {
  const [categoryCount, setCategoryCount] = useState({
    A: {count: 0, price: 0},
    B: {count: 0, price: 0},
    C: {count: 0, price: 0},
    D: {count: 0, price: 0},
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const infoRef = useRef(null);

  const onClosePopup = () => {
    infoRef.current?.closePopUp();
  };
  const onShowPopup = () => {
    infoRef.current?.showPopUp();
  };

  useEffect(() => {
    // console.log('props.selectedBreedBulk?hshshshhshsh', props?.categories);
    categoryCount.A.id = parseInt(props?.categories[0]?.id);
    categoryCount.B.id = parseInt(props?.categories[1]?.id);
    categoryCount.C.id = parseInt(props?.categories[2]?.id);
    categoryCount.D.id = parseInt(props?.categories[3]?.id);
  }, [props]);

  useEffect(() => {
    let received = categoryCount;
    let totalPrice =
      received.A.price + received.B.price + received.C.price + received.D.price;

    console.log('Total Price from Addition::', totalPrice);
    setTotalPrice(totalPrice.toFixed(2));
  }, [categoryCount || props?.selectedType]);

  useEffect(() => {
    let animalHeadCount = props.selectedBreedBulk?.animalHeadCount;
    if (animalHeadCount) {
      // console.log(" testlog", props.selectedBreedBulk?.selectedAnimals)
      let breedArrayProcessed = props.selectedBreedBulk?.selectedAnimals?.map(
        item => {
          // debugger
          item.breedPercentage = item.count / animalHeadCount;
          // return item;
        },
      );
    }
    if (props.categories) {
      let categories = props.categories;
      categories.map(item => {
        let price = item.price;
        let breedprices = item.prices;
        breedprices.map(item => {
          item.breed_price =
            item?.multiplier != 0 ? item.multiplier * price : 1 * price;
        });
      });
    }
  }, [props]);

  const {selectedType} = props;
  const prevSelectedType = usePrevious(selectedType?.value);
  console.log('prev type::', prevSelectedType);
  useEffect(() => {
    console.log('PREV SELECTED', prevSelectedType);
    console.log('current SELECTED', selectedType?.value);

    if (prevSelectedType !== selectedType?.value) {
      setTotalPrice(0);
      setCategoryCount({
        A: {count: 0, price: 0},
        B: {count: 0, price: 0},
        C: {count: 0, price: 0},
        D: {count: 0, price: 0},
      });
    }
  }, [selectedType]);

  return (
    <>
      <View style={tagAnimal_.animalTypeMainBox}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: normalize(15),
          }}>
          <Text style={tagAnimal_.labelText}>
            {strings('tag_animal.animal_categories')}
          </Text>
          <TouchableOpacity
            onPress={onShowPopup}
            // style={{ alignSelf: 'flex-end' }}
          >
            <Image source={require('../../assets/images/ic_help.png')} />
          </TouchableOpacity>
        </View>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 15}}
          renderItem={({item}) => {
            return (
              <BulkAddContainer
                categories={props.categories}
                selectedBreedAnimals={props.selectedBreedBulk?.selectedAnimals}
                categoryCount={categoryCount}
                setCategoryCount={setCategoryCount}
                animalHeadCount={props.selectedBreedBulk?.animalHeadCount}
                parentCategoryCount={() => {}}
                onQuantityAdd={received => {
                  received.totalPrice = totalPrice;
                  props.onQuantityAdd(received);
                }}
                categoryName={item}
                selectedType={props.selectedType}
              />
            );
          }}
          data={['A', 'B', 'C', 'D']}
          ListHeaderComponent={() => (
            <View>
              <TouchableOpacity
                style={{
                  borderRadius: 4,
                  marginBottom: normalize(12),
                  backgroundColor: '#FDE1D7',
                  flexDirection: 'row',
                  height: 53,
                  width: '100%',
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Image
                  source={require('../../assets/images/animal_breed/ic_animalCount.png')}
                  style={{height: 25, width: 25}}
                />
                <Text
                  style={{
                    fontSize: 24,
                    color: '#F76A38',
                    fontFamily: 'Roboto-Bold',
                    marginLeft: 10,
                  }}>
                  {props.selectedBreedBulk?.animalHeadCount}
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    color: '#F76A38',
                    fontFamily: 'Roboto-Regular',
                    marginLeft: 10,
                  }}>
                  {props?.selectedType?.value?.toLowerCase() == 'goat'
                    ? strings('tag_animal.goats')
                    : props?.selectedType?.value?.toLowerCase() == 'sheep'
                    ? strings('tag_animal.sheep')
                    : props?.selectedType?.value?.toLowerCase() == 'cow'
                    ? strings('tag_animal.cow')
                    : strings('tag_animal.buffalo')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  borderRadius: 4,
                  marginBottom: normalize(12),
                  backgroundColor: '#F76A38',
                  flexDirection: 'row',
                  height: 53,
                  width: '100%',
                  alignSelf: 'center',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 20,
                    color: 'white',
                    fontFamily: 'Roboto-Medium',
                    marginLeft: 10,
                  }}>
                  {strings('tag_animal.total_price')}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    marginRight: 10,
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: 20,
                      color: 'white',
                      fontFamily: 'Roboto-Bold',
                    }}>
                    {totalPrice}
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      color: 'white',
                      fontFamily: 'Roboto-Regular',
                    }}>
                    {'Rs. '}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        />

        {/* <BulkAddContainer
                    setFieldValue={setBQuantity}
                    onQuantityAdd={props.onQuantityAdd}
                    fieldValue={Bquantity}
                    categoryName="B" />

                <BulkAddContainer
                    setFieldValue={setCQuantity}
                    onQuantityAdd={props.onQuantityAdd}
                    fieldValue={Cquantity}
                    categoryName="C" />

                <BulkAddContainer
                    setFieldValue={setDQuantity}
                    onQuantityAdd={props.onQuantityAdd}
                    fieldValue={Dquantity}
                    categoryName="D" /> */}
      </View>

      <CenterModal
        closePopUp={onClosePopup}
        categories={props?.categories}
        ref={infoRef}
        onTouchOutsideClose={true}
        //     renderContentComponent={<InfoModal
        //         closePopUp={onClosePopup}
        //         categories={props.categories}
        //     />
        // }
      />
    </>
  );
};

export default BulkAddition;

const styles = StyleSheet.create({
  mainContainer: {
    paddingHorizontal: totalSize(2.5),
    flex: 1,
    height: normalize(2),
    backgroundColor: 'white',
  },
  titleText: {
    alignSelf: 'flex-start',
    marginTop: totalSize(3),
    fontSize: totalSize(2.5),
  },
  subText: {
    alignSelf: 'flex-start',
    fontSize: totalSize(2.5),
    fontSize: totalSize(2),
    color: '#E25A2A',
    marginTop: totalSize(2),
  },
});
