import {
    StyleSheet,
    Dimensions,
    Platform
} from 'react-native';
const { width, height } = Dimensions.get('window');
import Globals from "../utilities/globals";
import { normalize } from '../helpers/NormalizeSize';
import { getDeviceInfo, isWithSafeArea } from '../utilities/deviceInfo';
const ELEMENT_WIDTH = width - 30;
const ELEMENT_WIDTH_IPAD = width - 100;
let deviceWidth = width - 100;
var color = '#EA5184';

export default StyleSheet.create({
    container: {
        width: width,
        justifyContent: 'center',
        marginBottom: 25,

    },
    navTitleImage: {
        width: normalize(200),
        height: normalize(30)
    },
    navBtn: {
        width: normalize(50),
        height: normalize(50),
        marginTop: normalize(0),
        marginRight: normalize(20),
    },
    navImage: {
        width: normalize(30),
        height: normalize(30),
        marginTop: normalize(10),
        marginRight: normalize(-8),
        alignSelf: 'center'
    },
    headerStyle: {
        backgroundColor: '#E25A2A'
    },
    headerTitleStyle: {
        color: 'white', alignSelf: 'center'
    },
    flatList: {
        height: height - normalize(201),
        width: width,
        backgroundColor: "white"
    },
    flatListView: {
        flex: 1,
        width: "100%",
        justifyContent: 'center',
        flexDirection: 'row',
        backgroundColor: '#F6F6F6',
        borderRadius: 8

    },
    flatListContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    flatListInerViewContiner: {
        flex: 1,
        alignItems: 'center'
    },
    flatListInerView: {
        flex: 1, flexDirection: 'row', justifyContent: 'space-around'
    },
    flatListSeprator: {
        height: 0.5, backgroundColor: 'gray', marginTop: 10
    },
    labelText: {
        color: "#2699fb",
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(20),
        marginTop: 10,
        marginBottom: 10,
        textAlign: "center",
    },
    labelText_: {
        color: "white",
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(20),
        marginTop: 10,
        marginBottom: 10,
        textAlign: "center",
    },
    boxes: {
        height: 100, marginRight: 20, marginLeft: 20, backgroundColor: '#fee7d0'
    },
    farmerText: {
        color: "#E25A2A",
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(20),
        textAlign: "center",
        backgroundColor: "white",
        padding: normalize(20),
    },
    farmerTextNotFound: {
        color: "#E25A2A",
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(20),
        textAlign: "center",
        backgroundColor: "white",
        padding: normalize(20),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 200
    },
    versionText: {
        color: "black",
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(20),
        marginTop: 10,
        bottom: 30,
        textAlign: "center",
        backgroundColor: 'white'
    },
    farmerNameText: {
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(18),
        marginTop: 10,
        textAlign: "center",
    },
    bottom: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: 10
    },
    avatar: {
        marginTop: 10,
        width: normalize(150),
        height: normalize(150),
        borderRadius: normalize(150 / 2),
        overflow: 'hidden',
        justifyContent: 'center',

    },
    gradientButtonText: {
        flex: 1,
        color: 'white',
        textAlign: 'center',
        fontSize: 17,
        alignItems: 'center',
        justifyContent: 'center'
    },
    remainingAmountHeader: {
        flexDirection: 'row',
        padding: 13,
    },
    remainingAmountGradient: {
        flex: 1,
        borderRadius: 6,
        marginTop: normalize(30)
    },
    remainingAmountContainer: {
        flex: 1,
        marginTop: normalize(30)
    }


});
