// import React, {Component} from 'react';
// import {CommonActions, StackActions} from '@react-navigation/native';
// import {
//   Text,
//   Image,
//   TouchableOpacity,
//   Keyboard,
//   View,
//   FlatList,
// } from 'react-native';
// import {tagAnimal_} from '../../styles/index';
// import {strings} from '../../locales/i18n';
// import {
//   goat_type_icon,
//   buffallo_type_icon,
//   sheep_type_icon,
//   cow_type_icon,
//   chechmark,
// } from './../../utilities/images';
// import {ScrollView} from 'react-native-gesture-handler';
// import {normalize} from '../../helpers/NormalizeSize';
// import Footer from '../../shared/FooterButton';
// import {heightPercentageToDP} from 'react-native-responsive-screen';
// import { Loader_ } from '../shared';
// let animalTypes = {
//   goat: {image: goat_type_icon, text: 'tag_animal.goats'},
//   buffalo: {image: buffallo_type_icon, text: 'tag_animal.buffalo'},
//   sheep: {image: sheep_type_icon, text: 'tag_animal.sheep'},
//   cow: {image: cow_type_icon, text: 'tag_animal.cow'},
// };
// export class SelectAnimalType extends Component {
//   state = {
//     selectedText: '',
//     defaultSelected: '',
//     editItem: '',
//     // bEnableButton: this.props.buttonProps.bEnableButton,
//   };
//   constructor(props) {
//     super(props);
//   }

//   componentDidMount() {
//     this.performAction(this.props);
//   }
//   performAction(props) {
//     this.setState({
//       defaultSelected: props.defaultSelection,
//       selectedText: props.defaultSelection,
//       editItem: props.onEditItem,
//     });
//     if (props.defaultSelection != '') {
//       this.setAction(props.defaultSelection, props);
//     }

//     if (props.onEditItem != '') {
//       this.setState({selectedText: props.onEditItem.goat_type});
//       this.setAction(props.onEditItem.goat_type, props);
//     }
//   }
//   componentWillReceiveProps(nextProps) {
//     if (nextProps.defaultSelection != this.props.defaultSelection) {
//       this.performAction(nextProps);
//     }
//     if (nextProps.onEditItem != this.props.onEditItem) {
//       this.performAction(nextProps);
//     }
//   }

//   setAction(defaultSelection, props) {
//     if (defaultSelection == 'goat') {
//       props.onSelectType(defaultSelection, goat_type_icon);
//     } else if (defaultSelection == 'sheep') {
//       props.onSelectType(defaultSelection, sheep_type_icon);
//     } else if (defaultSelection == 'cow') {
//       props.onSelectType(defaultSelection, cow_type_icon);
//     } else if (defaultSelection == 'buffallo') {
//       props.onSelectType(defaultSelection, buffallo_type_icon);
//     }
//   }

//   onAuthComplete(props) {}

//   async _handlePress() {
//     Keyboard.dismiss();
//   }

//   buttonPressed(text, icon, id, item) {
//     this.setState({selectedText: text});
//     this.props.onSelectType(text, icon, id, item);
//     this.setState({bEnableButton: true});
//     return;

//     if (this.state.defaultSelected == text) {
//       this.setState({selectedText: text});
//       this.props.onSelectType(text, icon);
//     }
//     if (this.state.defaultSelected == '') {
//       this.setState({selectedText: text});
//       this.props.onSelectType(text, icon);
//     }
//   }

//   async updateParentState(data) {
//     this.props.updateParentState(data);
//   }

//   getOpacityLevel(currentType) {
//     if (this.state.defaultSelected != '') {
//       if (
//         this.state.selectedText == currentType ||
//         this.state.selectedText == ''
//       ) {
//         return 1;
//       } else {
//         return 0.5;
//       }
//     } else {
//       return 1;
//     }
//   }

//   renderItem({item, index}) {
//     let slug = item?.slug;
//     return (
//       <View
//         style={[
//           tagAnimal_.animalTypeInerBox,
//           {flex: 1, marginBottom: normalize(20)},
//         ]}>
//         <View opacity={this.getOpacityLevel(slug)} style={{width: '100%'}}>
//           <TouchableOpacity
//             style={[
//               {
//                 backgroundColor: 'black',
//                 height: normalize(144),
//                 width: normalize(135),
//                 alignItems: 'center',
//                 borderRadius: 5,
//               },
//               index % 2 != 0 && {marginLeft: 10},
//             ]}
//             onPress={() =>
//               this.buttonPressed(slug, animalTypes[slug].image, item.id, item)
//             }>
//             <Text
//               style={{
//                 height: normalize(33),
//                 color: 'white',
//                 textAlign: 'center',
//                 fontFamily: 'Roboto-Medium',
//                 fontSize: normalize(18),
//                 marginTop: 4,
//               }}>
//               {strings(animalTypes[slug].text)}
//             </Text>
//             {this.state.selectedText == slug && (
//               <Image
//                 style={[tagAnimal_.checkmarkerStyle]}
//                 resizeMode="contain"
//                 source={chechmark}
//               />
//             )}
//             <Image
//               style={{
//                 height: normalize(111),
//                 width: normalize(135),
//                 borderBottomLeftRadius: 5,
//                 borderBottomRightRadius: 5,
//               }}
//               // resizeMode='contain'
//               source={animalTypes[slug].image}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     );
//   }

//   render() {
//     return (
//       <View style={tagAnimal_.animalTypeMainBox}>
//         <ScrollView
//           showsVerticalScrollIndicator={false}>
//           <View style={{paddingVertical: heightPercentageToDP(1.5)}}>
//             <Text style={[tagAnimal_.labelText]}>
//               {strings('tag_animal.animal_bulk_types')}
//             </Text>
//           </View>
//             <FlatList
//               numColumns={2}
//               contentContainerStyle={tagAnimal_.flatListContainer}
//               renderItem={item => this.renderItem(item)}
//               data={this.props.data}
//               keyExtractor={(item, index) => index.toString()}
//             />
//         </ScrollView>
//       </View>
//     );
//   }
// }

// export default SelectAnimalType;




import React, { useState, useEffect, useCallback } from 'react';
import {
  Text,
  Image,
  TouchableOpacity,
  Keyboard,
  View,
  FlatList,
  ScrollView,
} from 'react-native';
import { tagAnimal_ } from '../../styles/index';
import { strings } from '../../locales/i18n';
import {
  goat_type_icon,
  buffallo_type_icon,
  sheep_type_icon,
  cow_type_icon,
  chechmark,
} from './../../utilities/images';
import { normalize } from '../../helpers/NormalizeSize';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { animalListingJsonData, ASYNC_KEYS } from '../../utilities/constants';
import { Loader_ } from '../shared';

let animalTypes = {
  goat: { image: goat_type_icon, text: 'tag_animal.goats' },
  buffalo: { image: buffallo_type_icon, text: 'tag_animal.buffalo' },
  sheep: { image: sheep_type_icon, text: 'tag_animal.sheep' },
  cow: { image: cow_type_icon, text: 'tag_animal.cow' },
};

const SelectAnimalType = (props) => {
  const [selectedText, setSelectedText] = useState('');
  const [defaultSelected, setDefaultSelected] = useState('');
  const [editItem, setEditItem] = useState('');
  const [listData, setListData] = useState(props.data);
  const performAction = () => {
    setDefaultSelected(props.defaultSelection);
    setSelectedText(props.defaultSelection);
    setEditItem(props.onEditItem);
    if (props.defaultSelection !== '') {
      setAction(props.defaultSelection);
    }

    if (props.onEditItem !== '') {
      setSelectedText(props.onEditItem.goat_type);
      setAction(props.onEditItem.goat_type);
    }
  };
  const fetchData = async () => {
    performAction();
  };
  useEffect(() => {
    fetchData();
  }, [props.defaultSelection, props.onEditItem]);
  const setAction = (defaultSelection) => {
    if (defaultSelection === 'goat') {
      props.onSelectType(defaultSelection, goat_type_icon);
    } else if (defaultSelection === 'sheep') {
      props.onSelectType(defaultSelection, sheep_type_icon);
    } else if (defaultSelection === 'cow') {
      props.onSelectType(defaultSelection, cow_type_icon);
    } else if (defaultSelection === 'buffallo') {
      props.onSelectType(defaultSelection, buffallo_type_icon);
    }
  }

  const buttonPressed = (text, icon, id, item) => {
    setSelectedText(text);
    props.onSelectType(text, icon, id, item);
  };

  const getOpacityLevel = (currentType) => {
    if (defaultSelected !== '') {
      return selectedText === currentType || selectedText === '' ? 1 : 0.5;
    } else {
      return 1;
    }
  };

  const renderItem = ({ item, index }) => {
    let slug = item?.slug;
    return (
      <View style={[tagAnimal_.animalTypeInerBox, { flex: 1, marginBottom: normalize(20) }]}>
        <View opacity={getOpacityLevel(slug)} style={{ width: '100%' }}>
          <TouchableOpacity
            style={[
              {
                backgroundColor: 'black',
                height: normalize(144),
                width: normalize(135),
                alignItems: 'center',
                borderRadius: 5,
              },
              index % 2 !== 0 && { marginLeft: 10 },
            ]}
            onPress={() => buttonPressed(slug, animalTypes[slug].image, item.id, item)}
          >
            <Text
              style={{
                height: normalize(33),
                color: 'white',
                textAlign: 'center',
                fontFamily: 'Roboto-Medium',
                fontSize: normalize(18),
                marginTop: 4,
              }}
            >
              {strings(animalTypes[slug].text)}
            </Text>
            {selectedText === slug && (
              <Image
                style={[tagAnimal_.checkmarkerStyle]}
                resizeMode="contain"
                source={chechmark}
              />
            )}
            <Image
              style={{
                height: normalize(111),
                width: normalize(135),
                borderBottomLeftRadius: 5,
                borderBottomRightRadius: 5,
              }}
              source={animalTypes[slug].image}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={tagAnimal_.animalTypeMainBox}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingVertical: heightPercentageToDP(1.5) }}>
          <Text style={[tagAnimal_.labelText]}>
            {strings('tag_animal.animal_bulk_types')}
          </Text>
        </View>
        <FlatList
          numColumns={2}
          contentContainerStyle={tagAnimal_.flatListContainer}
          renderItem={renderItem}
          data={listData}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={() => <Text>I am fine</Text>}
        />
      </ScrollView>
    </View>
  );
}

export default SelectAnimalType;
