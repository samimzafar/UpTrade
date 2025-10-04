/**
 *
 * Initial Component:
 * Container that show two navigation buttons.
 *
 */

//Built-in components from React
import React, {Component} from 'react';
import {
  Text,
  Image,
  View,
  ActivityIndicator,
  StatusBar,
  Dimensions,
  I18nManager,
} from 'react-native';
import {getValue} from '../../utilities/storageWrapper';
import {IS_LOGIN} from '../../utilities/constants';
import {strings, isRTL} from '../../locales/i18n';
import SplashScreen from 'react-native-splash-screen';
import {normalize} from '../../helpers/NormalizeSize';

const {width, height} = Dimensions.get('window');

class Initial extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    SplashScreen.hide();
    I18nManager.forceRTL(true);
    //StatusBar.setHidden(true);

    (async () => {
      const value = await getValue(IS_LOGIN);

      if (value === '1') {
        //this.props.navigation.replace('GoogleMap', {show: true});
        this.props.navigation.replace('Home', {show: true});
      } else {
        this.props.navigation.replace('SignIn', {show: true});
      }
    })();
  }

  componentWillUnmount() {
    console.log('componentWillUnmount');
  }

  static navigationOptions = {
    //To hide the ActionBar/NavigationBar
    header: null,
  };

  /* RENDER VIEW */
  render() {
    return (
      <View
        style={{
          flex: 1,
          // justifyContent: 'center',
          // alignItems: 'center',
          backgroundColor: 'transparent',
        }}>
        {/* <StatusBar 
          backgroundColor="white"
          barStyle="light-content"
          translucent={true} />  */}
        <Image
          style={{
            backgroundColor: 'transparent',
            position: 'absolute',
            left: 100,
            right: 100,
            //top: (100-StatusBar.currentHeight),
            bottom: 100,
            width: width - 200,
            height: height - 200,
            // margin: normalize(100),
            // padding: normalize(100),
            justifyContent: 'center',
            alignItems: 'center',
          }}
          resizeMode="contain"
          source={require('../../assets/images/logo_orange-1.png')}
        />
        {/* <ActivityIndicator
          style={{ position: 'absolute', bottom: 10, right: (width - 40) / 2 }}
          animating={true}
          color="#E25A2A"
          size="large" /> */}
      </View>
    );
  }
}

export default Initial;
