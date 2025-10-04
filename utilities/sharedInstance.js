/**
 * Call Procedure
 * DateUtils.getDifferenceFromNow("2018-07-05T03:01:00.087Z")
 */
import {Alert, Platform} from 'react-native';
import {strings} from '../locales/i18n';
import {CommonActions, StackActions} from '@react-navigation/native';
import {clearValues, setValue, getValue} from './storageWrapper';
import {NETWORK_STATE} from './constants';

// import React, { Component } from 'react';
// import { StatusBar, Platform, PushNotificationIOS, NetInfo } from 'react-native';
// import Moment from 'moment';
// import PushNotification from 'react-native-push-notification';
// import { LOCALE_STRINGS } from './constants';
// import { getValue } from './storageWrapper';

export function showAlertWithCallback(sTitle, sMessage, onOkPressed) {
  if (!this.alertPresent) {
    this.alertPresent = true;
    Alert.alert(
      sTitle,
      sMessage,
      [
        {
          text: 'OK',
          onPress: () => {
            this.alertPresent = false;
            onOkPressed();
          },
        },
      ],
      {cancelable: true},
    );
  } else {
    this.alertPresent = false;
  }
}

export function showAlert(sTitle, sMessage) {
  if (!this.alertPresent) {
    this.alertPresent = true;
    Alert.alert(
      sTitle,
      sMessage,
      [
        {
          text: 'OK',
          onPress: () => {
            this.alertPresent = false;
          },
        },
      ],
      {cancelable: true},
    );
  } else {
    this.alertPresent = false;
  }
}
export function makeTag(
  cnic,
  name,
  animalType,
  animalGender,
  animalWeight,
  cart,
  tags,
  agentName,
) {
  var name_,
    cnic_,
    animalType_,
    gender_,
    agentName_ = '';
  var animalWeight_ = 0;
  let result = '';
  let count = 1;

  if (/\s/.test(name)) {
    let one = name.slice(0, 1); // "72"
    let two = name.slice(name.indexOf(' ') + 1, name.indexOf(' ') + 2);
    name_ = one + two;
  } else {
    name_ = name.slice(0, 1);
  }
  if (/\s/.test(agentName)) {
    let one = agentName.slice(0, 1); // "72"
    let two = agentName.slice(
      agentName.indexOf(' ') + 1,
      agentName.indexOf(' ') + 2,
    );
    agentName_ = one + two;
  } else {
    agentName_ = agentName.slice(0, 1);
  }

  cnic_ = cnic.slice(0, 2);
  // agentName_ = agentName.slice(0, 2).toUpperCase();
  animalType_ = animalType.slice(0, 1).toUpperCase();
  gender_ = animalGender.slice(0, 1).toUpperCase();
  animalWeight_ = parseInt(animalWeight).toFixed(0);
  result = cnic_
    .concat('-')
    .concat(agentName_)
    .concat('-')
    .concat(name_)
    .concat(animalType_)
    .concat(gender_)
    .concat(animalWeight_);
  if (cart.length > 0) {
    cart.forEach(element => {
      if (element.goat_tag_no.includes(result)) {
        count++;
      }
    });
  } else {
    if (tags.length > 0) {
      tags.forEach(element => {
        if (element.goat_tag_no.includes(result)) {
          count++;
        }
      });
    }
  }
  result = result.concat('-').concat(count);
  return result;
}

export function logoutUser({navigation}) {
  (async () => {
    const networkState = await getValue(NETWORK_STATE);

    clearValues();
    setValue(NETWORK_STATE, networkState);
  })();

  const resetAction = StackActions.reset({
    index: 0,
    key: null,
    actions: [CommonActions.navigate({routeName: 'SignIn'})],
  });
  // navigation.navigate('SignIn')
  navigation.dispatch(resetAction);
}

export function logoutWithAlert(navigation) {
  showAlertWithCallback('Uptrade', strings('app.logout_txt'), () => {
    (async () => {
      const networkState = await getValue(NETWORK_STATE);

      clearValues();
      setValue(NETWORK_STATE, networkState);
    })();

    const resetAction = StackActions.reset({
      index: 0,
      key: null,
      actions: [CommonActions.navigate({routeName: 'SignIn'})],
    });
    navigation.dispatch(resetAction);
  });
}

// export function getTabLabel(index) {

//   (async () => {
//     var value = await getValue(LOCALE_STRINGS);
//     if (value != null) {
//       var savedString = JSON.parse(value)
//       if (index == 1) {
//         console.log("in func" + savedString.tabs.home)
//         var home = savedString.tabs.home
//         return home.toString();
//       }
//       else if (index == 2) {
//         return savedString.tabs.upcoming
//       }
//       else if (index == 3) {
//         return savedString.tabs.location
//       }
//       else if (index == 4) {
//         return savedString.tabs.profile
//       }
//     }
//     else {
//       if (index == 1)
//         return strings('tabs.home');
//       else if (index == 2)
//         return strings('tabs.upcoming');
//       else if (index == 3)
//         return strings('tabs.location');
//       else if (index == 4)
//         return strings('tabs.profile');
//     }
//   })();
// }

// export default class sharedInstance {

//   keys = ""

//   constructor() {

//   }

//   static _onSetLanguage(lang) {
//     keys.setLanguage(lang);
//   };

//   static setLanguages(data) {
//   }

//   static updateLanguages(data) {
//     keys.setContent(data)
//   }

//   static updateLocaleBasedData(data, lang) {
//     keys.setContent(Object.assign({}, strings.getLocaleObject(),
//       {
//         en: data
//       }));
//   }

//   static getYearsDifference() {
//     return Math.floor((localTimeNOW - localTimeGiven) / milliesPerYear)
//   }

//   static retriveError(response) {
//     return response[Object.keys(response)[0]];
//   }

//   static generateFormattedDate(dateTime) {
//     // var date_ = dateTime.split(' ')
//     // var dateVal = new Date(date_[0]);
//     // const local = DeviceInfo.getDeviceLocale() // 'en'
//     // Moment.locale(local)
//     var localed = Moment(dateTime).format('DD MMMM YYYY')
//     return localed
//   }

//   static generateFormattedBookingTimeSlot(startDateTime, endDateTime) {
//     var timeStart = Moment(startDateTime)
//     var formatedStartTime = timeStart.format('h A')

//     var timeEnd = Moment(endDateTime);
//     // const local = DeviceInfo.getDeviceLocale() // 'en'
//     // Moment.locale(local)
//     var formatedEndTime = (timeEnd).format('h A')
//     var result = '';
//     result = formatedStartTime + " - " + formatedEndTime;
//     return result
//   }

//   static generateFormattedBookingDateTime(startDateTime, endDateTime) {
//     // var date_start = startDateTime.split(' ')
//     // var dateStartVal = new Date(date_start[0]);
//     // const local = DeviceInfo.getDeviceLocale() // 'en'
//     // Moment.locale(local)

//     // var formatedStartDate = Moment(startDateTime).format('ddd, Do MMMM, YYYY')

//     // var formatedStartDate = Moment(startDateTime).format('ddd, Do MMM, YYYY')
//     var formatedStartDate = Moment(startDateTime).format('DD MMMM YYYY')

//     var timeStart = Moment(startDateTime)
//     // const local = DeviceInfo.getDeviceLocale() // 'en'
//     // Moment.locale(local)
//     var formatedStartTime = timeStart.format('h A')

//     var timeEnd = Moment(endDateTime);
//     // const local = DeviceInfo.getDeviceLocale() // 'en'
//     // Moment.locale(local)

//     // var idLocale = require('moment/locale/ar');
//     // Moment.locale('ar', idLocale);
//     var formatedEndTime = (timeEnd).format('h A')

//     var result = '';
//     result = formatedStartDate
//     // +"\n"+formatedStartTime
//     // +"-"+formatedEndTime;
//     return result
//   }

//   static cancelAllNotifications() {
//     if (Platform.OS === 'android')
//       PushNotification.cancelAllLocalNotifications()
//     else
//       PushNotificationIOS.cancelAllLocalNotifications();
//   }

//   static setupLocalNotification(data) {

//     for (let x = 0; x < data.length; x++) {
//       var notifDate = Moment(data[x].dateTime).format('DD MMMM YYYY')
//       var actualDate = notifDate + " 06:00";
//       // var actalDate = "2018-11-26 14:54";

//       let now1 = new Date(actualDate);
//       let now = new Date();

//       console.log("Notification added for > " + actualDate + ", will be added:" + (now1 >= now));
//       if (Platform.OS === 'android' && now1 >= now) {
//         PushNotification.localNotificationSchedule({
//           //... You can use all the options from localNotifications
//           message: "You have booking today at " + data[x].venue.name +
//             " on " + Moment(data[x].dateTime).format('HH:mm A'), // (required)
//           date: now1, // in 10 secs
//           id: data[x].id
//         });
//       }
//       else if (Platform.OS === 'ios' && now1 >= now) {

//         PushNotificationIOS.scheduleLocalNotification({
//           fireDate: now1.toISOString(),
//           alertBody: "You have booking today at " + data[x].venue.name +
//             " on " + Moment(data[x].dateTime).format('HH:mm A'), // (required)
//         });
//       }
//     }
//   }

//   static updateStatusBarToDarkColor(status) {
//     //Code to change statusbar color for both platforms
//     Platform.select({
//       ios: () => {
//         if (status == true) {
//           StatusBar.setBarStyle("dark-content");
//         }
//         else {
//           StatusBar.setBarStyle("light-content");
//         }
//       },
//       android: () => {
//         StatusBar.setBackgroundColor("#01579B");
//       }
//     })();
//   }
// }
