import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {totalSize, width} from 'react-native-dimension';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import Swiper from 'react-native-swiper';
import {normalize} from '../../helpers/NormalizeSize';
import {categoryImages} from '../../utilities/constants';
import InfoModal from '../tag/InfoModal';

export default class CenterModal extends React.Component {
  constructor(props) {
    super(props);
    
    this.state = {
      show: false,
      selectedCategory: 'A',
      selectedCategoryObject: this?.props?.categories[0],
    };
    // this.closePopUp()
  }
  
  renderOutSideTouchable = onTouch => {
    //console.log('hhh',this.props)
    const view = <View style={{width: '100%'}} />;
    if (!onTouch) return view;

    return (
      <TouchableWithoutFeedback
        onPress={this.closePopUp}
        style={{width: '100%'}}>
        {view}
      </TouchableWithoutFeedback>
    );
  };

  showPopUp = () => {
    this.setState({show: true});
  };
  closePopUp = () => {
    this.setState({show: false});
  };
  renderHeader({item}) {
    console.log(
      'this.props.categories::::32233232' +
      JSON.stringify(this?.props?.categories),
    )
    return (
      <TouchableOpacity
        style={{
          flex: 1,
        }}
        onPress={() => this.setState({selectedCategory: item})}>
        <Image
          source={
            this.state.selectedCategory == item
              ? categoryImages[item]
              : categoryImages[item + '-Negative']
          }
        />
        {/* <Text style={{ fontSize: totalSize(2) }}>{categoryName}</Text> */}
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <Modal
        animationType={'fade'}
        transparent={true}
        visible={this.state.show}
        onRequestClose={this.closePopUp}>
        <View
          style={{
            flex: 1,
            backgroundColor: '#000000AA',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Image source={require('../../')} />
          {this.renderOutSideTouchable(this.props.onTouchOutsideClose)}

          <View
            style={{
              width: '90%',
              borderRadius: width(2),
              backgroundColor: 'white',
              //paddingHorizontal:,
            }}>
            <TouchableOpacity
              onPress={() => this.props.closePopUp()}
              style={{
                height: 50,
                width: 50,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                // resizeMode='contain'
                style={{height: 20, width: 20}}
                source={require('../../assets/images/ic_close_black.png')}
              />
            </TouchableOpacity>

            <FlatList
              contentContainerStyle={{
                justifyContent: 'space-around',
                flex: 1,
                paddingHorizontal: normalize(15),
                // marginHorizontal: normalize(15),

                // width: '7%',
                // alignSelf: 'center',
                marginTop: normalize(15),
                //  backgroundColor: 'green',
              }}
              style={{
                width: '87%',
                // alignSelf: 'center',
              }}
              renderItem={item => this.renderHeader(item)}
              horizontal
              data={['A', 'B', 'C', 'D'].reverse()}
            />
            {/* {this.props.renderContentComponent}
             */}
            <InfoModal
              selectedCategory={this.props?.categories?.find(element => {
                return (
                  element.title.toLowerCase() ===
                  this.state.selectedCategory.toLowerCase()
                );
              })}
              //   selectedCategory={this.state.selectedCategoryObject}
            />
          </View>
        </View>
      </Modal>
    );
  }
}
