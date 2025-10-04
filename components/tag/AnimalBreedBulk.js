import React, {Component} from 'react';
import {CommonActions, StackActions} from '@react-navigation/native';
import {AddFarmerStyle_, CommonStyle_} from '../../styles/index';
import {
  Platform,
  StyleSheet,
  Text,
  Image,
  TextInput,
  Dimensions,
  Button,
  Alert,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  DeviceEventEmitter,
  I18nManager,
  StatusBar,
  FlatList,
  View,
} from 'react-native';

import {Button_, Loader_} from '../shared/index';
import {useHeaderHeight} from '@react-navigation/elements';
import {AddFarmerStyle2_} from '../../styles/index';
import {tagAnimal_} from '../../styles/index';

import {strings, isRTL} from '../../locales/i18n';
import {normalize} from '../../helpers/NormalizeSize';
import {setValue} from '../../utilities/storageWrapper';
import {
  IS_LOGIN,
  USER_NAME,
  USER_ID,
  USER_IMAGE,
  BASE_URL_TEST,
  ANIMAL_BREED_BY_CATEGORY,
  IMAGE_BASE_URL,
  ASYNC_KEYS,
} from '../../utilities/constants';
import {getValue} from '../../utilities/storageWrapper';
import {TextFieldAnimal_} from '../shared/index';

import {
  goatIcon,
  goat_breed_sindhi,
  goat_breed_tharee,
  goat_breed_barbary,
  goat_breed_camori,
  chechmark,
  notAvailable,
} from '../../utilities/images';
import FooterButton from '../../shared/FooterButton';
import {fetchGet} from '../../utilities/APIManager';
import {connect} from 'react-redux';
import {setAnimalBreedList} from '../../actions';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { BreedImagesList } from '../../assets/images';
import { getUpdatedAnimalBreeds } from '../../utilities/Methods';

const {width, height} = Dimensions.get('window');
const globalHeight = height - (20 + 140);
let deviceWidth = width - 100;
let animalTypes = {
  Rajanpuri: {
    image: goat_breed_tharee,
    text: 'tag_animal.goat_breed_rajanpuri',
  },
  Barbari: {image: goat_breed_barbary, text: 'tag_animal.goat_breed_barbari'},
  Kamori: {image: goat_breed_camori, text: 'tag_animal.goat_breed_kamori'},
  'Sindh Desi': {
    image: goat_breed_sindhi,
    text: 'tag_animal.goat_breed_Sindh Desi',
  },
  Pateri: {image: goat_breed_sindhi, text: 'tag_animal.goat_breed_Pateri'},
};
class AnimalBreedBulk extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      breed: '',
      editItem: '',
      isBreedValid: true,
      breedErrorMsg: '',
      selectedText: '',
      // breedItemCount: { tharee: 0, Barbari: 0, camori: 0, sindhi: 0 },
      breedItemCount: [],

      bEnableButton: false,
      animalCategoryID: 0,
      animalBreedList: [],
      loading: true,
      animalCountByBreed: 0,
      selectedType: '',
    };
  }

  // async getAnimalBreedByCategory(prevSelectedValue) {
  //   try {
  //     console.log('prev selected type::', prevSelectedValue?.value);
  //     console.log('cureent selected type::', this.props?.selectedType?.value);

  //     this.setState({loading: true});
  //     let response = await fetchGet(
  //       ANIMAL_BREED_BY_CATEGORY + this.props.animalCategoryID,
  //     );
  //     console.log('ID FROM GET BREEDCATEGORY::', this.props.animalCategoryID);
  //     // alert(JSON.stringify(response));
  //     console.log('Breed Category Response is::', JSON.stringify(response));
  //     if (response.status == 200) {
  //       this.props.setAnimalBreedList(response.data);
  //       if (prevSelectedValue?.value != this.props?.selectedType?.value) {
  //         this.setState({breedItemCount: [], animalBreedList: []});
  //       }
  //       this.setState({animalBreedList: response.data.breeds});
  //       if (response.data.breeds.length > 0) {
  //         response.data.breeds.forEach(item => {
  //           let object = {
  //             breed: item?.breed_urdu,
  //             count: 0,
  //             id: parseInt(item.id),
  //           };

  //           let temp = [...this.state.breedItemCount];
  //           this.setState({breedItemCount: []});
  //           console.log('temp array:::', temp);
  //           temp.push(object);

  //           this.setState({breedItemCount: temp});
  //           // this.setState({selectedType: this.props.selectedType});
  //         });
  //       }
  //       this.setState({loading: false});
  //     } else {
  //       this.props.setAnimalBreedList([]);
  //       this.setState({loading: false});

  //       // this.setState({animalBreedList: []});
  //     }
  //   } catch (error) {
  //     this.props.setAnimalBreedList([]);
  //     this.setState({loading: false});
  //     // this.setState({animalBreedList: []})
  //   }
  // }

  // componentDidMount() {
  //   this.performAction(this.props);
  // }

  // componentDidUpdate(prevProps, prevState) {
  //   if (prevProps != this.props) {
  //     console.log('prev props::', prevProps);
  //     console.log('current props::', this.props);
  //     this.setState({animalCategoryID: this.props.animalCategoryID});
  //     if (
  //       this.props.animalCategoryID > 0 &&
  //       prevState.animalCategoryID != this.props.animalCategoryID
  //     ) {
  //       console.log('I was called from did update');
  //       this.getAnimalBreedByCategory(prevProps?.selectedType);
  //     }
  //   }
  // }

  // performAction(props) {
  //   this.setState({
  //     selectedText: props.onEditItem.goat_breed,
  //     editItem: props.onEditItem,
  //   });

  //   if (props.onEditItem != '') {
  //     this.setState({selectedText: props.onEditItem.goat_breed});
  //     this.performActionss(props.onEditItem.goat_breed);
  //   }
  // }
  // componentWillReceiveProps(nextProps) {
  //   if (nextProps.onEditItem != this.props.onEditItem) {
  //     this.performAction(nextProps);
  //   }
  // }
  async getAnimalBreedByCategory(prevSelectedValue) {
    if (this.props.netInfoSatus) {
      try {
        this.setState({loading: true});
        let response = await fetchGet(
          ANIMAL_BREED_BY_CATEGORY + this.props.animalCategoryID,
        );
        if (response.status == 200) {
          this.props.setAnimalBreedList(response.data);
          if (prevSelectedValue?.value != this.props?.selectedType?.value) {
            this.setState({breedItemCount: [], animalBreedList: []});
          }
          this.setState({animalBreedList: response.data.breeds});
          if (response.data.breeds.length > 0) {
            response.data.breeds.forEach(item => {
              let object = {
                breed: item?.breed_urdu,
                count: 0,
                id: parseInt(item.id),
              };

              let temp = [...this.state.breedItemCount];
              this.setState({breedItemCount: []});
              temp.push(object);

              this.setState({breedItemCount: temp});
            });
          }
        } else {
          this.props.setAnimalBreedList([]);
        }
        this.setState({loading: false});
      } catch (error) {
        this.props.setAnimalBreedList([]);
        this.setState({loading: false});
      }
    } else {
      this.setState({loading: false});
      const animalBreedId=this.props.animalCategoryID
      const combinedAnimalBreedArray=await getValue(ASYNC_KEYS.COMBINED_ANIMAL_BREED_ARRAY)
      const parsedCombinedAnimalBreed=JSON.parse(combinedAnimalBreedArray)
      // const toCamelCase = (str) => {
      //   return str
      //     .toLowerCase()
      //     .replace(/\s(.)/g, (match, group1) => group1.toUpperCase())
      //     .replace(/\s/g, '')
      //     .replace(/^(.)/, (match, group1) => group1.toLowerCase());
      // };
      
      // const getLocalImagePath = (breed, categoryId) => {
      //   const imageIndex = parseInt(categoryId) - 1;
      //   const categoryImages = BreedImagesList[imageIndex];
      //   const normalizedBreed = toCamelCase(breed);
      //   const imagePath = categoryImages ? categoryImages[normalizedBreed] : null;
      //   return imagePath;
      // };
      
      // const updateBreedsWithLocalImages = (breeds, categoryId) => {
      //   return breeds.map(breed => (
      //     {
      //     ...breed,
      //     localImage: getLocalImagePath(breed.breed, categoryId),
      //   }));
      // };
      // const specificAnimalObject = parsedCombinedAnimalBreed.find(animal => animal.id == animalBreedId);
      // if (specificAnimalObject.breeds && specificAnimalObject.breeds.length > 0) {
      //   const updatedBreedsWithImages = updateBreedsWithLocalImages(specificAnimalObject.breeds, specificAnimalObject.id);
      //   this.setState({ animalBreedList: updatedBreedsWithImages });
      //   let breedItemCount = specificAnimalObject.breeds.map(item => ({
      //     breed: item?.breed_urdu,
      //     count: 0,
      //     id: parseInt(item.id),
      //   }));
      //   this.setState({breedItemCount});
      // }
      const specificAnimalObject = parsedCombinedAnimalBreed.find(animal => animal.id == animalBreedId);
      const updatedBreedsWithImages = getUpdatedAnimalBreeds(animalBreedId, parsedCombinedAnimalBreed);
      this.setState({ animalBreedList: updatedBreedsWithImages });
      let breedItemCount = specificAnimalObject.breeds.map(item => ({
        breed: item?.breed_urdu,
        count: 0,
        id: parseInt(item.id),
      }));
      this.setState({breedItemCount});

    }
  }

  componentDidMount() {
    this.performAction(this.props);
    if (this.props.animalCategoryID > 0) {
      this.getAnimalBreedByCategory(this.props.selectedType);
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps !== this.props) {
      this.setState({animalCategoryID: this.props.animalCategoryID});
      if (
        this.props.animalCategoryID > 0 &&
        prevState.animalCategoryID !== this.props.animalCategoryID
      ) {
        this.getAnimalBreedByCategory(prevProps.selectedType);
      }
    }
  }

  performAction(props) {
    this.setState({
      selectedText: props.onEditItem.goat_breed,
      editItem: props.onEditItem,
    });

    if (props.onEditItem !== '') {
      this.setState({selectedText: props.onEditItem.goat_breed});
      this.performActionss(props.onEditItem.goat_breed);
    }
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem !== this.props.onEditItem) {
      this.performAction(nextProps);
    }
  }

  performActionss(genderVal) {
    if (genderVal == 'tharee') {
      this.buttonPressed(genderVal, goat_breed_tharee);
    } else if (genderVal == 'sindhi') {
      this.buttonPressed(genderVal, goat_breed_sindhi);
    } else if (genderVal == 'barbary') {
      this.buttonPressed(genderVal, goat_breed_barbary);
    } else if (genderVal == 'camori') {
      this.buttonPressed(genderVal, goat_breed_camori);
    } else {
      this.onChangeBreed(genderVal);
    }
  }
  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text, icon) {
    this.setState({breed: ''});
    this.setState({selectedText: text});
    Keyboard.dismiss();
    this.props.onSelectBreed(text, icon);
  }

  async updateParentState(data) {
    this.props.updateParentState(data);
  }
  onChangeBreed(breed) {
    this.setState({breed: breed});
    this.setState({selectedText: ''});
    this.props.onSelectBreed(breed, null);
  }

  onSubmitEditing() {}
  renderItem({item, index}) {
    let breed = this.state.animalBreedList?.length > 0 ? item.breed : item;
    let title = animalTypes[breed];

    return (
      <View style={tagAnimal_.animalTypeOuterBox}>
        <View style={[tagAnimal_.animalTypeInerBoxBulk]}>
          <View>
            <View
              activeOpacity={1}
              style={{flexDirection: 'row'}}
            >
              <Image
                style={{
                  ...tagAnimal_.animalImageBulk,
                  backgroundColor: '#F6F6F6',
                  borderWidth: 1,
                  borderColor: 'grey',
                }}
                resizeMode="contain"
                // source={{uri: IMAGE_BASE_URL + item.image}}
                // source={
                //   this.props.netInfoSatus ?
                //     { uri: IMAGE_BASE_URL + item.image } : item.localImage
                // }
                source={
                  this.props.netInfoSatus
                    ? (item.image ? { uri: IMAGE_BASE_URL + item.image } : notAvailable)
                    : (item.localImage ? item.localImage : notAvailable)
                }
              />
              <View style={tagAnimal_.breedCountContainer}>
                <View
                  style={[
                    tagAnimal_.animalBreedTextView,
                    {
                      height: normalize(35),
                      width: normalize(175),
                    },
                  ]}>
                  <Text style={tagAnimal_.animalBreedText}>
                    {item?.breed_urdu}
                    {/* {strings(animalTypes[breed].text)} */}
                  </Text>
                </View>
                <View style={[tagAnimal_.breedInfoContainer]}>
                  <TouchableOpacity
                    onPress={() => {
                      let itemCount = this.state.breedItemCount[index]?.count;
                      itemCount += 1;
                      let temp = [...this.state.breedItemCount];
                      this.setState({breedItemCount: []});
                      temp[index].count = itemCount;
                      this.setState({breedItemCount: temp});
                      console.log('plus call::', temp);
                      let animalTotalCount = 0;
                      temp.forEach(item => {
                        animalTotalCount += item?.count;
                      });
                      console.log('Total Count::', animalTotalCount);

                      this.props.onselectedBreedBulk(animalTotalCount, temp);
                    }}
                    style={tagAnimal_.btnPlus}>
                    <Image
                      source={require('../../assets/images/animal_breed/ic_plus.png')}
                    />
                  </TouchableOpacity>
                  <TextInput
                    placeholder="0"
                    placeholderTextColor={'#F76A38'}
                    value={this.state.breedItemCount[index]?.count.toString()}
                    onChangeText={count => {
                      let temp = [...this.state.breedItemCount];
                      this.setState(
                        {breedItemCount: []},
                        () =>
                          (temp[index].count = parseInt(
                            count != ',' &&
                              count != '.' &&
                              count &&
                              count != '-' &&
                              count != ' '
                              ? count
                              : 0,
                          )),
                      );
                      this.setState({breedItemCount: temp});
                      console.log('plus call::', temp);
                      let animalTotalCount = 0;
                      temp.forEach(item => {
                        animalTotalCount += item?.count;
                      });
                      console.log('Total Count::', animalTotalCount);

                      this.props.onselectedBreedBulk(animalTotalCount, temp);
                    }}
                    style={{
                      ...tagAnimal_.breedItemCount,
                      backgroundColor: 'white',
                      color: '#F76A38',
                      fontFamily: 'Roboto-Bold',
                      textAlign: 'center',
                    }}
                    keyboardType="number-pad"
                  />
                  {/* </View> */}
                  {/* </View> */}
                  <TouchableOpacity
                    disabled={this.state.breedItemCount[index]?.count == 0}
                    onPress={() => {
                      let itemCount = this.state.breedItemCount[index]?.count;
                      itemCount = itemCount - 1;
                      let temp = [...this.state.breedItemCount];
                      this.setState({breedItemCount: []});
                      temp[index].count = itemCount;
                      this.setState({breedItemCount: temp});
                      console.log('minus call from minus::', temp);
                      let animalTotalCount = 0;
                      temp.forEach(item => {
                        animalTotalCount += item?.count;
                      });
                      console.log('Total Count:::::', animalTotalCount);

                      this.props.onselectedBreedBulk(animalTotalCount, temp);
                    }}
                    style={tagAnimal_.btnPlus}>
                    <Image
                      source={require('../../assets/images/animal_breed/ic_minus.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  }

  render() {
    let {breedItemCount, bEnableButton} = this.state;
    let animalTotalCount = 0;
    this.state.breedItemCount.forEach(item => {
      animalTotalCount += item.count;
    });
    console.log(
      'animaltotalcount ' +
        animalTotalCount +
        '  benablebutton ' +
        bEnableButton,
    );

    if (animalTotalCount && !bEnableButton) {
      this.setState({bEnableButton: true});
      this.props.onselectedBreedBulk(animalTotalCount, breedItemCount);
    }

    return (
      <View style={tagAnimal_.animalTypeMainBox}>
        <View style={{paddingVertical: heightPercentageToDP(1.5)}}>
          <Text style={[tagAnimal_.labelText]}>
            {strings('tag_animal.animal_breed_bulk_title')}
          </Text>
        </View>
        {this.state.loading == true ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Loader_ />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {this.state.animalBreedList?.length > 0 ? (
              <FlatList
                style={{marginTop: heightPercentageToDP(0.5)}}
                renderItem={(item, index) => this.renderItem(item, index)}
                data={
                  this.state.animalBreedList
                }
                keyExtractor={(item, index) => index.toString()}
                ListHeaderComponent={() => (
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
                      {animalTotalCount}
                    </Text>
                    <Text
                      style={{
                        fontSize: 20,
                        color: '#F76A38',
                        fontFamily: 'Roboto-Regular',
                        marginLeft: 10,
                      }}>
                      {this?.props?.selectedType?.value?.toLowerCase() == 'goat'
                        ? strings('tag_animal.goats')
                        : this.props?.selectedType?.value?.toLowerCase() ==
                          'sheep'
                        ? strings('tag_animal.sheep')
                        : this.props?.selectedType?.value?.toLowerCase() ==
                          'cow'
                        ? strings('tag_animal.cow')
                        : strings('tag_animal.buffalo')}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            ) : (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: height,
                  marginTop: -100,
                }}>
                <Text
                  style={{
                    fontFamily: 'Roboto-Medium',
                    color: '#000',
                    fontSize: 20,
                  }}>
                  No Data Found.
                </Text>
              </View>
            )}
          </ScrollView>
        )}
      </View>
    );
  }
}

const mapStateToProps = state => ({
  breedList: state.AnimalLotBuyingReducer,
});

const mapDispatchToProps = dispatch => ({
  setAnimalBreedList: list => dispatch(setAnimalBreedList(list)),
});

export default connect(mapStateToProps, mapDispatchToProps)(AnimalBreedBulk);
