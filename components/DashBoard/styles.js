import {StyleSheet} from 'react-native';
import { normalize } from '../../helpers/NormalizeSize';
import {
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    topImageContainer: {
        marginStart: 12,
        marginEnd: 12,
        marginTop: 8,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addBtnImage: {
        width: normalize(12),
        height: normalize(12),
        marginStart: 6,
        marginEnd: 6,
    },
    addFarmerIcon: {
        width: normalize(15),
        height: normalize(19),
        alignSelf: 'center',
        justifyContent: 'center',
    },
    renderItemTopContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: hp(1),
    },
    renderFarmerImage: {
        width: hp(4),
        height: hp(4),
        borderRadius: hp(4) / 2,
    },
    userName: {
        color: 'black',
        fontFamily: 'Roboto-Regular',
        fontSize: normalize(15),
        color: '#F76A38',
        fontWeight: 'bold',
        textAlign: 'left',
        textAlignVertical: 'bottom',
        marginLeft: 5,
    },
    bulkImageContainer: {
        flexDirection: 'row',
        flex: 1,
        marginEnd: normalize(30),
    },
    tagText: {
        marginStart: 10,
        color: '#2699FB',
        textDecorationLine: 'underline',
        fontFamily: 'Roboto-Medium',
        fontSize: normalize(14),
    },
    tagContainer: {
        flexDirection: 'column',
        marginStart: 10,
        flex: 1,
    },
    animalTitle: {
        marginStart: 10,
        color: '#707070',
        fontFamily: 'Roboto-Medium',
        fontSize: normalize(14),
    },
    amountContainer: {
        justifyContent: 'center',
        position: 'absolute',
        bottom: 0,
        padding: normalize(5),
        paddingHorizontal: 12,
        borderRadius: normalize(17),
        backgroundColor: '#FFD9D9',
    },
    animalContainer: {
        flexDirection: 'row',
        marginVertical: 10,
        alignItems: 'center',
    },
});