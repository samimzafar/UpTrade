import {
    Dimensions, 
    Platform, 
    PixelRatio
} from 'react-native';
import { create, PREDEF_RES } from 'react-native-pixel-perfect'
import { getDeviceInfo, isWithSafeArea } from '../utilities/deviceInfo';

const base_unit_height = 592;
const base_unit_width = 360
const { width, height } = Dimensions.get('window');

const designResolution = {
    width: 375,
    height: 667
} //this size is the size that your design is made for (screen size)
const perfectSize = create(designResolution)


// class NormalizeSize {
//     constructor() {
//         this.normalize = this.normalize.bind(this);
//     }
// }
export function normalize(size) {

    //Approach 1

    // return (size / base_unit_height) * height;


    //Approach 2

    if (!isWithSafeArea()) {
        return perfectSize(size)// returns the actual size needed to make 50 fit the screen perfectly according to original design
    }


    //No Approach
    else {
        return size;
    }
}


export function normalizeX(size) {

    //Approach 1

    // return (size / base_unit_height) * height;


    //Approach 2

    // if (!isWithSafeArea()) {
    return perfectSize(size)// returns the actual size needed to make 50 fit the screen perfectly according to original design
    // }


    //No Approach
    // else {
    // return size;
    // }
}



// module.exports = new NormalizeSize();