import React, { Component } from 'react';
import {
  Text,
  Image,
  Alert,
  TouchableOpacity,
  Keyboard,
  View,
} from 'react-native';

import { tagAnimal_ } from '../../styles/index';

import { strings } from '../../locales/i18n';
import { normalize } from '../../helpers/NormalizeSize';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { photo_indicater } from '../../utilities/images';
import {
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { internetStatusHandler } from '../../utilities/Methods';

export class AnimalPicture extends Component {
  constructor(props) {
    super(props);

    this.state = {
      avatarSource: null,
      loading: false,
      editItem: '',
      isBulk: props.isBulk,
      animalImage: '',
      selectedPic: {},
      fromCamera: true,
    };
    this.selectPhotoTapped = this.selectPhotoTapped.bind(this);
  }

  componentDidMount() {
    this.performAction(this.props);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps != this.props) {
      console.log('prev props::', prevProps);
      console.log('current props::', this.props);

      console.log('I was called from did update');
      if (prevProps?.selectedType?.value != this.props?.selectedType?.value) {
        if (this.state.isBulk) {
          this.setState({avatarSource: null});
        }
      }
    }
  }
  performAction(props) {
    this.setState({
      selectedText: props.onEditItem.goat_pic,
      editItem: props.onEditItem,
    });

    if (props.onEditItem != '') {
      if (typeof props.onEditItem.goat_pic == 'string') {
        this.setState({avatarSource: {uri: props.onEditItem.goat_pic}});
      } else {
        this.setState({avatarSource: props.onEditItem.goat_pic});
      }
      this.performActionss(props.onEditItem.goat_pic);
    }
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.onEditItem != this.props.onEditItem) {
      this.performAction(nextProps);
    }
    if (nextProps.uploadAnimal?.data != this.props.uploadAnimal?.data) {
      this.onImageUploaded(nextProps.uploadAnimal);
    }
  }
  onImageUploaded(nextProps) {
    let {data} = nextProps;

    if (data.status == 200) {
      this.setState({loading: false});
      var type = {
        value: 'pic',
        icon: this.state.animalImage,
        uploadedImage: data.image_url,
      };

      this.setState({selectedPic: type});
      this.props.onselectPic(type);
    } else if (data.status) {
      this.setState({loading: false});
      Alert.alert('', 'Failed to upload the image.');
    }
  }
  onselectedPic(text) {
    this.setState({animalImage: text});
    (async () => {
      const netInfoState = await internetStatusHandler()
      if(netInfoState?.isInternetReachable){
        this.setState({loading: true});
        console.log('Props animalpicture inside ', this.props);
        this.props.uploadAnimalImageAPI(text.uri);
      } else {
        const type = {
          value: 'pic',
          icon: this.state.animalImage,
          // icon: text.uri,
          uploadedImage: '',
        };
        this.setState({selectedPic: type});
      }
    })();

  }
  performActionss(source) {
    this.setState({
      avatarSource: source,
      loading: true,
    });
    this.onselectedPic(source);
  }

  onAuthComplete(props) {}

  async _handlePress() {
    Keyboard.dismiss();
  }

  buttonPressed(text) {}

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  selectPhotoTapped = async () => {
    const imageOptions = {
      quality: 1.0,
      maxWidth: 500,
      maxHeight: 500,
      storageOptions: {
        skipBackup: true,
      },
    };
    if (this.state.fromCamera == true) {
      await launchCamera(imageOptions, response => {
        console.log('Response a = ', response);

        if (response.didCancel) {
        } else if (response.error) {
        } else if (response.customButton) {
        } else {
          let newWidth = 800;
          let newHeight = 650;
          const source = {uri: response?.assets[0]?.uri};
          this.setState({
            avatarSource: source,
          });
          this.onselectedPic(source);
          this.props.onAvatarSourceChange(source);
        }
      });
    } else {
      await launchImageLibrary(imageOptions, response => {
        console.log('Response a = ', response);

        if (response.didCancel) {
        } else if (response.error) {
        } else if (response.customButton) {
        } else {
          let newWidth = 800;
          let newHeight = 650;
          const source = {uri: response?.assets[0]?.uri};
          this.setState({
            avatarSource: source,
          });
          this.onselectedPic(source);
          this.props.onAvatarSourceChange(source);
        }
      });
    }
  };

  onPhotoTakePress(value) {
    this.setState(
      {
        fromCamera: value,
      },
      () => {
        this.selectPhotoTapped();
      },
    );
  }
  render() {
    return (
      <View style={{flex: 1}}>
        <Text
          style={[
            tagAnimal_.labelText,
            {paddingHorizontal: widthPercentageToDP(5)},
          ]}>
          {strings(
            this.state.isBulk
              ? 'tag_animal.herd_pic_title'
              : 'tag_animal.animal_pic_title',
          )}
        </Text>

        <View style={{flex: 0.8}}>
          {this.state.avatarSource === null ? (
            <Image
              style={tagAnimal_.animalPic}
              resizeMode="contain"
              source={
                this.state.isBulk
                  ? require('../../assets/images/herdpictureButton.png')
                  : photo_indicater
              }
            />
          ) : (
            <Image
              style={{
                marginTop: 50,
                width: normalize(150),
                height: normalize(150),
                borderRadius: 5,
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
              }}
              resizeMode="contain"
              source={this.state.avatarSource}
            />
          )}
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: widthPercentageToDP(15),
          }}>
          <TouchableOpacity
            onPress={() => this.onPhotoTakePress(true)}
            underlayColor="#99d9f4">
            <Image
              style={tagAnimal_.camera}
              resizeMode="contain"
              source={require('../../assets/images/cameraButton.png')}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => this.onPhotoTakePress(false)}
            underlayColor="#99d9f4">
            <Image
              style={tagAnimal_.camera}
              resizeMode="contain"
              source={require('../../assets/images/Gallery.png')}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

export default AnimalPicture;
