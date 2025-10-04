import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setValue(key, value) {
    try {
        if (key == null || key == '') return false;
        await AsyncStorage.setItem(key, value);
        return true;
      } catch (sError) {
        console.log(
          `Storage setValue >> Key:${key} Value: ${value} Error: ${sError}`,
        );
        return false;
      }
}
export async function getValue(key) {
    try {
        const value = await AsyncStorage.getItem(key);
        // console.log('got > '+key+">> "+value);
        // console.log('got 2 > '+key+JSON.stringify(value));
        return value;
    } catch (error) {
        return "";
    }
}
export function getValue2(key) {
    try {
        const value = AsyncStorage.getItem(key);
        return value;
    } catch (error) {
        return "";
    }
}
export async function removeItemValue(key) {
    try {
        await AsyncStorage.removeItem(key);
    } catch (error) {
        //console.log(error);
    }
}
export async function clearValues() {
    try {
        await AsyncStorage.clear();
    } catch (error) {
        //console.log(error);
    }
}