import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width, height } = Dimensions.get('window');
import Globals from "../utilities/globals";
import { normalize } from '../helpers/NormalizeSize';
export default StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        marginStart: normalize(12),
        marginEnd: normalize(12),
    },
    titleContainer: {
        justifyContent: 'center', alignItems: 'center'
    },
    checkoutTitle: {
        alignContent: 'center',
        marginTop: 10,
        marginBottom: 10,
        fontSize: normalize(30)
    },
    checkoutText: {
        alignContent: 'center',
        marginTop: 10,
        marginBottom: 15,
        fontSize: normalize(25),
        color: '#E25A2A',
        fontWeight: 'bold'
    },
    avatar: {
        width: normalize(82),
        height: normalize(82),
        borderRadius: normalize(82 / 2),
        overflow: 'hidden',
        justifyContent: 'center',
        marginBottom: normalize(15)
    },
    lotPic: {
        flex: 1,
        width: null,
        height: normalize(132),
        borderRadius: normalize(8),
        marginTop: normalize(8)
    },
    listDividerInner: {
        backgroundColor: '#B3B3B3', height: 1, marginTop: 6
    },
    listItemInner: {
        flexDirection: 'row',
        marginTop: 6
    },
    listItemKey: {
        flexGrow: 1, fontSize: normalize(18), textAlign: "justify", marginStart: 0, fontFamily: 'Roboto-Regular'
    },
    listItemValue: {
        flexGrow: 1, fontSize: normalize(18), textAlign: 'right', marginStart: 0, color: '#E25A2A', fontFamily: 'Roboto-Regular'
    },
    listDivider: {
        height: 1,
        width: "100%",
        backgroundColor: "#E25A2A",
        marginTop: 12,
        marginBottom: 12
    }
})