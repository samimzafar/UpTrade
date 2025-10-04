import {
  StyleSheet,
  Text,
  Image,
  View,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React from 'react';
import {totalSize, height, width} from 'react-native-dimension';
import tagAnimal from '../../styles/tagAnimal';
import {tagAnimal_} from '../../styles';
import {normalize} from '../../helpers/NormalizeSize';
import {useState} from 'react';
import {useEffect} from 'react';
import {categoryImages} from '../../utilities/constants';
import {widthPercentageToDP} from 'react-native-responsive-screen';

const BulkAddContainer = ({
  categories,
  selectedBreedAnimals,
  categoryCount,
  setCategoryCount,
  categoryName,
  parentCategoryCount,
  onQuantityAdd,
  animalHeadCount,
  selectedType,
}) => {
  useEffect(() => {
    parentCategoryCount(categoryCount);
  }, [categoryCount || selectedType]);
  function checkAnimalHeadCountReached(categoryCount, isTyped) {
    // alert(JSON.stringify(categoryCount));
    let total =
      parseInt(categoryCount.A.count) +
      parseInt(categoryCount.B.count) +
      parseInt(categoryCount.C.count) +
      parseInt(categoryCount.D.count);

    if (isTyped) {
      if (total > parseInt(animalHeadCount)) return true;
      else false;
    } else {
      if (total >= parseInt(animalHeadCount)) return true;
      else false;
    }
  }
  const increment = () => {
    try {
      console.log('category count::::::', categoryCount);
      if (checkAnimalHeadCountReached(categoryCount, false)) return;

      let breadItemCount = JSON.stringify(categoryCount);
      breadItemCount = JSON.parse(breadItemCount);
      breadItemCount[categoryName].count = breadItemCount[
        categoryName
      ].count += 1;
      let breeditemUpdated = updatePrice(breadItemCount);
      if (checkAnimalHeadCountReached(breeditemUpdated, false)) {
        onQuantityAdd(breeditemUpdated);
      }
    } catch (error) {
      console.log('error', error);
    }
  };
  function updatePrice(breadItem) {
    console.log('slected animals::::', selectedBreedAnimals);
    console.log('categories:::', JSON.stringify(categories));
    selectedBreedAnimals?.map((item, index) => {
      console.log('Index of array', index);
      // console.log('ITEM::::::::', categories[0].prices);
      item.categoryA =
        item.breedPercentage *
        breadItem.A.count *
        categories[0]?.prices[index]?.breed_price;
      item.categoryB =
        item.breedPercentage *
        breadItem.B.count *
        categories[1].prices[index]?.breed_price;
      item.categoryC =
        item.breedPercentage *
        breadItem.C.count *
        categories[2].prices[index]?.breed_price;

      item.categoryD =
        item.breedPercentage *
        breadItem.D.count *
        categories[3].prices[index]?.breed_price;
    });

    console.log('Breed updated prices testlog ', selectedBreedAnimals);
    return getEachCategoryTotal(selectedBreedAnimals, breadItem);
  }
  const decrement = () => {
    console.log('decrement');
    let breadItemCount = JSON.stringify(categoryCount);
    breadItemCount = JSON.parse(breadItemCount);
    breadItemCount[categoryName].count = breadItemCount[
      categoryName
    ].count -= 1;
    setCategoryCount(breadItemCount);

    let breeditemUpdated = updatePrice(breadItemCount);

    onQuantityAdd(breeditemUpdated);
  };

  function getEachCategoryTotal(selectedBreedAnimals, breadItem) {
    let categoryA = 0;
    let categoryB = 0;
    let categoryC = 0;
    let categoryD = 0;
    selectedBreedAnimals.map(item => {
      categoryA += item.categoryA;
      categoryB += item.categoryB;
      categoryC += item.categoryC;
      categoryD += item.categoryD;
    });

    let localCategoryCount = JSON.stringify(breadItem);
    localCategoryCount = JSON.parse(localCategoryCount);

    localCategoryCount.A.price = parseInt(categoryA);
    localCategoryCount.B.price = parseInt(categoryB.toFixed(1));
    localCategoryCount.C.price = parseInt(categoryC.toFixed(1));
    localCategoryCount.D.price = parseInt(categoryD.toFixed(1));
    setCategoryCount(localCategoryCount);
    return localCategoryCount;
    console.log('geteachcatgorytotal ', localCategoryCount);
  }
  return (
    <View style={styles.animalAddCintainer}>
      <View style={styles.rowContainer}>
        <View style={{flex: 6, alignItems: 'center', marginTop: -10}}>
          <Image source={categoryImages[categoryName]} />
          {/* <Text style={{ fontSize: totalSize(2) }}>{categoryName}</Text> */}
        </View>
      </View>
      <View
        style={[
          tagAnimal_.breedInfoContainer,
          {width: '100%', justifyContent: 'flex-end'},
        ]}>
        <TouchableOpacity
          onPress={increment}
          style={[
            tagAnimal_.btnPlus,
            {backgroundColor: 'white', borderWidth: 1, borderColor: '#E2E2E2'},
          ]}>
          <Image
            source={require('../../assets/images/animal_breed/ic_plus.png')}
          />
        </TouchableOpacity>

        {/* <View style={tagAnimal_.breedItemCount}> */}
        {/* <Text style={tagAnimal_.animalBreedText}>
                        {categoryCount[categoryName].count}
                    </Text> */}

        {/* console.log("decrement")
        let breadItemCount = JSON.stringify(categoryCount)
        breadItemCount = JSON.parse(breadItemCount)
        breadItemCount[categoryName].count = breadItemCount[categoryName].count -= 1
        setCategoryCount(breadItemCount)

        let breeditemUpdated = updatePrice(breadItemCount)

        onQuantityAdd(breeditemUpdated) */}
        <TextInput
          style={{
            ...tagAnimal_.breedItemCount,
            backgroundColor: 'white',
            color: '#F76A38',
            textAlign: 'center',
            fontFamily: 'Roboto-Bold',
            fontSize: widthPercentageToDP(4),
          }}
          value={categoryCount[categoryName].count.toString()}
          keyboardType="number-pad"
          onTextInput={({nativeEvent: {text}}) => {
            let breadItemCount = JSON.stringify(categoryCount);
            breadItemCount = JSON.parse(breadItemCount);
            breadItemCount[categoryName].count = breadItemCount[
              categoryName
            ].count = parseInt(
              text != ',' && text != '.' && text && text != '-' && text != ' '
                ? text
                : 0,
            );
            if (!checkAnimalHeadCountReached(breadItemCount, true)) {
              setCategoryCount(breadItemCount);
              let breeditemUpdated = updatePrice(breadItemCount);
              onQuantityAdd(breeditemUpdated);
            } else {
              alert('Entered value cannot be greater than total count');
              breadItemCount[categoryName].count = 0;
              setCategoryCount(breadItemCount);
            }
          }}
          // editable={categoryCount[categoryName].count === 2 ? true : false}
          //onSubmitEditing={{nativeEvent: {text,eventCode, target}} => {
          //console.log(val);
          /*  */
          //}}
        />
        {/* </View> */}
        <TouchableOpacity
          disabled={categoryCount[categoryName].count == 0}
          onPress={decrement}
          style={[tagAnimal_.btnPlus, {backgroundColor: 'white'}]}>
          <Image
            source={require('../../assets/images/animal_breed/ic_minus.png')}
          />
        </TouchableOpacity>
        <View style={{flex: 0.8}}>
          <Text
            style={{
              fontFamily: 'Roboto-Medium',
              fontSize: normalize(14),
              color: '#707070',
            }}>
            Rs.
          </Text>
          <Text
            style={{
              fontFamily: 'Roboto-Medium',
              fontSize: normalize(20),
              color: '#707070',
            }}>
            {categoryCount[categoryName].price.toFixed(1)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BulkAddContainer;

const styles = StyleSheet.create({
  animalAddCintainer: {
    paddingHorizontal: totalSize(1.5),
    backgroundColor: '#F6F6F6',
    marginTop: totalSize(3),
    paddingBottom: totalSize(1.5),
  },
  smallBox: {
    height: height(4),
    width: width(10),
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  minusPlus: {
    fontSize: totalSize(3),
    color: '#E25A2A',
  },
  inputFieldStyle: {
    height: totalSize(4.5),
    width: totalSize(10),
    backgroundColor: 'white',
    textAlign: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
});
