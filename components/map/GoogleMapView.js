import React, {useState, useEffect, useRef} from 'react';
import {
  Text,
  View,
  ActivityIndicator,
  Image,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Linking,
  AppState,
  SafeAreaView,
} from 'react-native';
// import Geolocation from 'react-native-geocoding';
import {Button_} from '../shared';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import globals, {COLOR} from '../../utilities/globals';
import {normalize} from '../../helpers/NormalizeSize';
import Geocoder from 'react-native-geocoding';
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';

Geocoder.init('AIzaSyC26eZslqlEflwc3bG5bhcU3l5FmBmYpWM', {language: 'ur'}); // use a valid API key

import MapView, {Marker} from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import {useIsFocused} from '@react-navigation/native';

const MapScreen = ({navigation}) => {
  const [region, setRegion] = useState(null);
  const [address, setAddress] = useState(null);
  const [locationAllowed, setLocationAllowed] = useState(true);

  // const appState = useRef(AppState.currentState);
  // const [appStateVisible, setAppStateVisible] = useState(appState.current);

  // useEffect(() => {
  //   const subscription = AppState.addEventListener('change', nextAppState => {
  //     if (
  //       appState.current.match(/inactive|background/) &&
  //       nextAppState === 'active'
  //     ) {
  //       console.log('App has come to the foreground!');
  //       enableLocation();
  //     }

  //     appState.current = nextAppState;
  //     setAppStateVisible(appState.current);
  //     console.log('AppState', appState.current);
  //   });

  //   return () => {
  //     subscription.remove();
  //   };
  // }, []);

  useEffect(() => {
    // getCurrentLocation();
    // console.log('navigation', navigation.isFocused());
    enableLocation();
  }, []);

  const getCurrentLocation = () => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        getAddress(latitude, longitude);
        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
        setLocationAllowed(true);
      },

      error => {
        console.log('I am error', error);
        setLocationAllowed(false);
      },
      {enableHighAccuracy: true, timeout: 20000, maximumAge: 1000},
    );
  };

  const enableLocation = () => {
    RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
      interval: 10000,
      fastInterval: 5000,
    })
      .then(data => {
        // debugger;
        // console.log('data', data);
        // alert('jjj');
        // requestLocation();
        getCurrentLocation();
        // The user has accepted to enable the location services
        // data can be :
        //  - "already-enabled" if the location services has been already enabled
        //  - "enabled" if user has clicked on OK button in the popup
      })
      .catch(err => {
        enableLocation();

        // The user has not accepted to enable the location services or something went wrong during the process
        // "err" : { "code" : "ERR00|ERR01|ERR02|ERR03", "message" : "message"}
        // codes :
        //  - ERR00 : The user has clicked on Cancel button in the popup
        //  - ERR01 : If the Settings change are unavailable
        //  - ERR02 : If the popup has failed to open
        //  - ERR03 : Internal error
      });
    // getCurrentLocation();
  };
  const onRegionChange = region => {
    setRegion(region);
  };

  const onRegionChangeComplete = region => {
    console.log(region);
    getAddress(region?.latitude, region?.longitude);
  };
  const getAddress = (latitude, longitude) => {
    Geocoder.from(latitude, longitude)
      .then(json => {
        console.log('address', json.results[0].formatted_address);
        var addressComponent = json.results[0].address_components[0];
        setAddress(json.results[0].formatted_address);
        //console.log(addressComponent);
      })
      .catch(error => console.log(error));
  };

  return (
    <>
      {/* <ScrollView style={{flex: 1}}> */}
      {region ? (
        <MapView
          loadingEnabled
          loadingIndicatorColor="orange"
          loadingBackgroundColor="grey"
          style={{flex: 1}}
          initialRegion={region}
          onRegionChange={onRegionChange}
          //onMarkerDragEnd={onDragEnd}
          onRegionChangeComplete={onRegionChangeComplete}>
          <Marker
            coordinate={region}
            title="My Location"
            description={address}
            style={{
              paddingHorizontal: widthPercentageToDP(2),
              width: widthPercentageToDP(70),
            }}
          />
        </MapView>
      ) : locationAllowed ? (
        <ActivityIndicator size={'large'} color={'orange'} style={{flex: 1}} />
      ) : (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          {/* <TouchableOpacity onPress={() => Linking.openSettings()}> */}
          <Text
            style={{
              textAlign: 'center',
              paddingHorizontal: widthPercentageToDP(5),
              color: 'black',
              fontFamily: 'Roboto-Medium',
              fontSize: widthPercentageToDP(4),
            }}>
            براہ کرم Map View استعمال کرنے کے لئے اس ایپ کو لوکیشن کی رسائی دی
            جائے .
          </Text>
          {/* </TouchableOpacity> */}
        </View>
      )}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={-100}
        style={{backgroundColor: '#FFF'}}>
        <View style={{paddingHorizontal: widthPercentageToDP(5)}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: heightPercentageToDP(2),
            }}>
            <Image
              source={require('../../assets/images/icon_home.png')}
              resizeMode="contain"
            />

            <Text
              style={{
                paddingHorizontal: widthPercentageToDP(2),
                color: COLOR.BLACK,
                fontFamily: 'Roboto-Bold',
                fontSize: widthPercentageToDP(5),
              }}>
              کسان کا پتہ
            </Text>
          </View>
          <TextInput
            style={{
              borderWidth: address?.length > 0 ? 1 : 0.5,
              borderColor:
                address?.length > 0 ? 'green' : globals.COLOR.INPUTBORDER,
              marginBottom: heightPercentageToDP(1.5),
              paddingHorizontal: widthPercentageToDP(2),
              color: 'black',
              fontFamily: 'Roboto-Regular',
              fontSize: normalize(16),
              minHeight: normalize(50),
            }}
            placeholder="کسان کا پتہ درج کریں۔"
            multiline
            defaultValue={address}
            onChangeText={text => setAddress(text.trim())}
            placeholderTextColor="grey"
          />

          <Button_
            isEnabled={address?.length > 0}
            isImgBtn={true}
            onPress={() =>
              navigation.navigate('AddFarmer1', {
                address: address,
              })
            }
            text=""
            isBorder={true}
          />
        </View>
      </KeyboardAvoidingView>
      <SafeAreaView />
      {/* </ScrollView> */}
    </>
  );
};

export default MapScreen;
