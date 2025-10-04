

import React, { Component } from 'react';
import { Image, StyleSheet, Text, Platform, View } from 'react-native';
import { TabNavigator, StackNavigator, TabView, createBottomTabNavigator } from 'react-navigation'
import { createStackNavigator } from 'react-navigation-stack'

// import { Icon } from 'react-native-vector-icons';
import Icon from 'react-native-vector-icons/FontAwesome';

import BookingContainer from '../container/bookingContainer';
import BookingDetailContainer from '../components/tabs/BookingDetailContainer';
import UpcomingContainer from '../container/upcomingContainer';
import ProfileContainer from '../container/profileContainer';
import VouchersContainer from '../container/loyalty/vouchersContainer'
import Profile from '../components/tabs/Profile';
import VouchersGift from '../components/tabs/loyalty/VouchersGift'

import ClassesContainer from '../components/tabs/classes/ClassesContainer';
import LocationsContainer from '../components/tabs/LocationsContainer';
import LocationsDetailContainer from '../components/tabs/LocationsDetailContainer';
import PricingDetailContainer from '../components/tabs/PricingDetailContainer';
import LoyaltyContainer from '../container/loyalty/vouchersContainer';

import {
    classesIcon, classesSelectedIcon,
    locationIcon, locationSelectedIcon,
    homeIcon, homeSelectedIcon,
    profileIcon, profileSelectedIcon,
    upcomingIcon, upcomingSelectedIcon
} from './../utilities/images';
import { strings, isRTL, langCode } from '../locales/i18n';
import { LOCALE_STRINGS, LOCALE } from '../utilities/constants';
import { getValue } from '../utilities/storageWrapper';
import { normalize } from '../helpers/NormalizeSize';
import sharedInstance, { getTabLabel } from '../utilities/sharedInstance';





const BookingStack = createStackNavigator({
    Booking: BookingContainer,
    BookingDetail: BookingDetailContainer,
},
{
    initialRouteName: BookingContainer,
    headerMode: 'none',
    navigationOptions: {
        gesturesEnabled: false
    }
});

var home_label = strings('tabs.home')
var upcoming_label = strings('tabs.upcoming');
var classes_label = strings('tabs.classes');
var location_label = strings('tabs.location');
var profile_label = strings('tabs.profile');
var loyalty_label = strings('tabs.loyalty');

var locName = "";
var test = "";


// console.log("tab created 2 > " + getTabLabel(1) + " > ");

(async () => {
    // home_label = strings('tabs.home');
    // upcoming_label = strings('tabs.upcoming');
    // location_label = strings('tabs.location');
    // profile_label = strings('tabs.profile');
    //  this.forceUpdate();
    locName = await getValue(LOCALE);
    test = await getValue("sana1");

    
    var value = await getValue(LOCALE_STRINGS);

    console.log("createBottomTabNavigator: " + locName + ", " + test + ", " + isRTL())

    if (isRTL() == true && locName == "en") {
        locName = "ar"
    }
    else if (!isRTL() && locName == "ar") {
        locName = "en"
    }

    if (value != null) {
        var savedString = JSON.parse(value)

        home_label = savedString.tabs.home
        console.log("found value > " + home_label);
        // if(locName === 'en' && home_label != "HOME")
        // home_label = strings('tabs.home');
        upcoming_label = savedString.tabs.upcoming
        location_label = savedString.tabs.location
        profile_label = savedString.tabs.profile
    }
    else {
        // home_label = strings('tabs.home');
        // upcoming_label = strings('tabs.upcoming');
        // location_label = strings('tabs.location');
        // profile_label = strings('tabs.profile');

        // console.log(" nofound value > ");
    }
})();

//StackNavigator
const HomeStack = createStackNavigator({
    Booking: { screen: BookingContainer },
    BookingDetail: { screen: BookingDetailContainer },
},
    {
        initialRouteName: 'Booking',
        headerMode: 'none',
        navigationOptions: {
            gesturesEnabled: false
        }
    });

HomeStack.navigationOptions = ({ navigation }) => {

    let tabBarVisible = true;
    let routeName = navigation.state.routes[navigation.state.index].routeName

    if (routeName == 'BookingDetail') {
        tabBarVisible = false
    }

    return {
        tabBarVisible,
    }
}


const LocationStack = createStackNavigator({
    Locations: { screen: LocationsContainer },
    LocationsDetail: { screen: LocationsDetailContainer },
    PricingDetail: { screen: PricingDetailContainer },
},
    {
        initialRouteName: 'Locations',
        headerMode: 'none',
        navigationOptions: {
            gesturesEnabled: false
        }
    });

    
LocationStack.navigationOptions = ({ navigation }) => {

    let tabBarVisible = true;
    let routeName = navigation.state.routes[navigation.state.index].routeName

    if (routeName == 'LocationsDetail' || routeName == 'PricingDetail') {
        tabBarVisible = false
    }

    return {
        tabBarVisible,
    }
}

const ProfileStack = createStackNavigator({
    Profile: { screen: Profile },
    Locations: { screen: LocationsContainer },
    LocationsDetail: { screen: LocationsDetailContainer },
    PricingDetail: { screen: PricingDetailContainer },
},
    {
        initialRouteName: 'Profile',
        headerMode: 'none',
        navigationOptions: {
            gesturesEnabled: false
        }
    });

ProfileStack.navigationOptions = ({ navigation }) => {

    let tabBarVisible = true;
    let routeName = navigation.state.routes[navigation.state.index].routeName

    if (routeName == 'Locations' || routeName == 'LocationsDetail' || routeName == 'PricingDetail') {
        tabBarVisible = false
    }

    return {
        tabBarVisible,
    }
}




const ClassesStack = createStackNavigator({
    Classes: { screen: ClassesContainer }
},
    {
        initialRouteName: 'Classes',
        headerMode: 'none',
        navigationOptions: {
            gesturesEnabled: false
        }
    });

    
ClassesStack.navigationOptions = ({ navigation }) => {

    let tabBarVisible = true;
    let routeName = navigation.state.routes[navigation.state.index].routeName

    if (routeName == 'ClassesDetail' || routeName == 'PricingDetail') {
        tabBarVisible = false
    }

    return {
        tabBarVisible,
    }
}

// const AppStackNavigator = createStackNavigator({
//   Splash_: SplashContainer,
//   WalkThrough_: WalkThroughContainer,
//   Startup_: Startup,
//   SignUp_: SignUpContainer,
//   SignIn_: SignInContainer,
//   Forgot_: ForgotPwdContainer,
//   SelectVenue_: VenueListingContainer,
//   HomeTab_: tabNavigator,
// },
// {
//   initialRouteName: screenName,
//   headerMode: 'none',
//   navigationOptions: {
//     gesturesEnabled: false
// }
// });


// const Icon = createIconSetFromFontello(fontelloConfig);
const AppTabNavigator = createBottomTabNavigator({
    Home: {
        screen: HomeStack,
        navigationOptions: {
            tabBarLabel: ({ focused }) => {

                return (
                    <View style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginBottom: Platform.OS === "ios" ? (Platform.isPad ? 0 : normalize(3)) : normalize(3),
                        marginLeft: Platform.OS === "ios" ? (Platform.isPad ? normalize(10) : 0) : 0,
                        marginTop: Platform.OS === "ios" ? (Platform.isPad ? normalize(5) : 0) : 0,
                    }}>
                        <Text
                            style={[styles.tab_lable, {
                                color: focused ? '#4F4F4F' : '#A6A6A6'
                            }]}>{home_label}</Text></View>
                )
            },
            headerMode: 'screen',
            // tabBarIcon: <Image source={learnColour}/>,
            // showIcon: true,
            // showLabel: true,
            // tabBarIcon: ({ tintColor }) =>  <Icon name={"star"} size={22} color={tintColor} />
            // tabBarIcon: ({ tintColor }) =>  <Image source={homeIcon} style={styles.icon}/>
            tabBarIcon: ({ focused }) => {
                const image = focused
                    ? homeSelectedIcon
                    : homeIcon
                return (
                    <Image
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    },
    /*Class: {
        screen: ClassesContainer,
        navigationOptions: {
           tabBarIcon: ({ focused }) => {
                const image = focused 
                ? classesSelectedIcon
                : classesIcon
                return (
                    <Image 
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    },*/
    Upcoming: {
        screen: UpcomingContainer,
        navigationOptions: {
            headerMode: 'screen',
            tabBarLabel: ({ focused }) => {

                return (

                    <View style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginBottom: Platform.OS === "ios" ? (Platform.isPad ? 0 : normalize(3)) : normalize(3),
                        marginLeft: Platform.OS === "ios" ? (Platform.isPad ? normalize(10) : 0) : 0,
                        marginTop: Platform.OS === "ios" ? (Platform.isPad ? normalize(5) : 0) : 0,
                    }}>
                    <Text
                        style={[styles.tab_lable, {
                            color: focused ? '#4F4F4F' : '#A6A6A6'
                        }]}>{upcoming_label}</Text>
                        </View>
                )
            },
            tabBarIcon: ({ focused }) => {
                const image = focused
                    ? upcomingSelectedIcon
                    : upcomingIcon
                return (
                    <Image
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    },
    Classes: {
        screen: ClassesStack,
        navigationOptions: {
            headerMode: 'screen',
            tabBarLabel: ({ focused }) => {

                return (

                    <View style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginBottom: Platform.OS === "ios" ? (Platform.isPad ? 0 : normalize(3)) : normalize(3),
                        marginLeft: Platform.OS === "ios" ? (Platform.isPad ? normalize(10) : 0) : 0,
                        marginTop: Platform.OS === "ios" ? (Platform.isPad ? normalize(5) : 0) : 0,
                    }}>
                    <Text
                        style={[styles.tab_lable, {
                            color: focused ? '#4F4F4F' : '#A6A6A6'
                        }]}>{classes_label}</Text>
                        </View>
                )
            },
            tabBarIcon: ({ focused }) => {
                const image = focused
                    ? upcomingSelectedIcon
                    : upcomingIcon
                return (
                    <Image
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    },
    Loyalty: {
        screen: LoyaltyContainer,
        navigationOptions: {
            headerMode: 'screen',
            tabBarLabel: ({ focused }) => {

                return (

                    <View style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginBottom: Platform.OS === "ios" ? (Platform.isPad ? 0 : normalize(3)) : normalize(3),
                        marginLeft: Platform.OS === "ios" ? (Platform.isPad ? normalize(10) : 0) : 0,
                        marginTop: Platform.OS === "ios" ? (Platform.isPad ? normalize(5) : 0) : 0,
                    }}>
                    <Text
                        style={[styles.tab_lable, {
                            color: focused ? '#4F4F4F' : '#A6A6A6'
                        }]}>{loyalty_label}</Text>
                        </View>
                )
            },
            tabBarIcon: ({ focused }) => {
                const image = focused
                    ? locationSelectedIcon
                    : locationIcon
                return (
                    <Image
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    },
    Profile: {
        screen: ProfileStack,
        navigationOptions: {
            headerMode: 'screen',
            tabBarLabel: ({ focused }) => {

                return (
                    <View style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginBottom: Platform.OS === "ios" ? (Platform.isPad ? 0 : normalize(3)) : normalize(3),
                        marginLeft: Platform.OS === "ios" ? (Platform.isPad ? normalize(10) : 0) : 0,
                        marginTop: Platform.OS === "ios" ? (Platform.isPad ? normalize(5) : 0) : 0,
                    }}>
                    <Text
                        style={[styles.tab_lable, {
                            color: focused ? '#4F4F4F' : '#A6A6A6'
                        }]}>{profile_label}</Text>
                        </View>
                )
            },
            tabBarIcon: ({ focused }) => {
                const image = focused
                    ? profileSelectedIcon
                    : profileIcon
                return (
                    <Image
                        source={image}
                        style={styles.icon}
                    />
                )
            }
        }
    }
},
    {
        lazy: false,
        initialRouteName: 'Home',
        tabBarOptions: {
            labelStyle: {
                fontSize: 8,
                fontFamily: Platform.OS === 'ios' ? 'Hurme Geometric Sans 4' : 'HurmeGeometricSans4 Bold',
                fontWeight: Platform.OS === 'ios' ? 'bold' : 'normal',
            },
            showLabel: true,
            shifting: true,
            activeTintColor: 'black',
            // activeTintColor: '#139CD4',
            inactiveTintColor: '#A6A6A6',
        }

    });

const styles = StyleSheet.create({
    icon: {
        width: 50,
        height: 24,
        resizeMode: 'contain'
    },
    tab_lable: {
        fontSize: normalize(8),
        fontFamily: 'Hurme Geometric Sans 4',
        fontWeight: '500',
        alignContent: 'center',
        alignItems: 'center',
    }
});

export default AppTabNavigator;