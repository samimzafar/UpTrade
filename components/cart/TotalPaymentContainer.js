import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { totalSize } from 'react-native-dimension'
import { normalize } from '../../helpers/NormalizeSize'
import { categoryImages } from '../../utilities/constants'

const TotalPaymentContainer = ({ category, quantity, total }) => {
    return (
        <View style={styles.TotalContainer} >


            <View style={styles.flexRow}>
                <Image style={{ height: normalize(30), width: normalize(29), marginRight: 15 }} source={categoryImages[category]} />
                <Image
                    // style={{ height: 20, width: 23, tintColor: '#F76A38' }}
                    source={require("../../assets/images/animal_breed/ic_animalCount.png")} />
                <Text style={styles.quantity}> {quantity} </Text>
            </View>
            <View style={styles.flexRow}>
                <Text style={styles.totalAmount}> {total} </Text>
                <Text style={styles.rsText}>Rs.</Text>
            </View>
        </View>
    )
}

export default TotalPaymentContainer

const styles = StyleSheet.create({

    flexRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    TotalContainer: {
        marginTop: totalSize(2),
        borderBottomWidth: 1,
        borderColor: '#E2E2E2',
        // backgroundColor: '#EFEFEF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // paddingHorizontal: totalSize(2),
        height: totalSize(5.5)
    },
    totalAmount: {
        color: '#707070',
        fontFamily: 'Roboto-Medium',
        fontWeight: 'bold',
        fontSize: normalize(18)
    },
    quantity: {
        color: '#707070',
        fontFamily: 'Roboto-Bold',

        fontSize: normalize(18)
    },
    rsText: {
        color: '#707070',
        fontFamily: 'Roboto-Medium',

        fontSize: normalize(14)
    }
})