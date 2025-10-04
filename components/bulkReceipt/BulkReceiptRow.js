import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { totalSize } from 'react-native-dimension'
import { normalize } from '../../helpers/NormalizeSize'
import { categoryImages } from '../../utilities/constants'
const BulkReceiptRow = ({ category, amount, tadad }) => {
    return (
        <View style={styles.mainContainer}>

            <View style={styles.innerRow}>
                <Image style={{ height: normalize(25), width: normalize(25), marginRight: 15 }} source={categoryImages[category]} />

                <Image source={require("../../assets/images/animal_breed/ic_animalCount.png")} />
                <Text style={styles.tadadText}> {tadad}</Text>
            </View>

            <Text style={styles.amount}>{amount}</Text>

        </View>
    )
}

export default BulkReceiptRow

const styles = StyleSheet.create({
    amount: {
        color: '#707070',
        fontFamily: 'Roboto-Bold',
        fontSize: normalize(15)
    },
    mainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: totalSize(2.3),
        paddingRight: normalize(15),
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderColor: '#E2E2E2',

    },
    innerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    tadadText: {
        marginLeft: 10,
        color: '#707070',
        fontFamily: 'Roboto-Bold',
        fontSize: normalize(18)
    }


})