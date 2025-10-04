import DeviceModelInfo from 'react-native-device-info';

export function getDeviceInfo() {
   return DeviceModelInfo.getModel();
}
export function getDeviceUniqueId() {
   return DeviceModelInfo.getDeviceUniqueId;
}

export function isWithSafeArea() {
   if (getDeviceInfo().includes("X")) {
      return true;
   }
   else {
      return false;
   }
}


export function getVersion() {
   return DeviceModelInfo.getVersion;
}

export function getBuild() {
   return DeviceModelInfo.getBuildNumber;
}