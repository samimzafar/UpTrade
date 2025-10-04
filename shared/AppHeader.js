import {
    BackHandler,
    View,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    Platform,
    Image,
    Text
} from 'react-native';
import React, { Component } from 'react';

export default AppHeader(props)
{
    let { navigation } = props;
    return {
        headerTitle: (
            <Image resizeMode='contain' style={HomeStyle_.navTitleImage} source={require('../../assets/images/Uptrade_Logo_White.png')} />
        ),
        headerStyle: { backgroundColor: '#E25A2A' },
        headerTintColor: 'white',
        headerBackTitleStyle: { color: 'transparent' },


        headerLeft: (<TouchableOpacity
            style={HomeStyle_.navCart}
            disabled={!(state.params.cartCounter != undefined && state.params.cartCounter != 0)}
            onPress={() => { state.params.handleCheckout() }} >
            <Image
                style={[HomeStyle_.navImage, { alignSelf: 'flex-end' }]}
                resizeMode='contain'
                source={require('../../assets/images/ic_cart.png')} />
            {(state.params.cartCounter != undefined && state.params.cartCounter != 0) &&
                <View style={checkoutStyle_.checkiutCounterContainer}>
                    <Text
                        style={checkoutStyle_.checkoutCounter}>
                        {state.params.cartCounter}</Text>
                </View>}
        </TouchableOpacity>),
        headerRight: (
            <View style={{ flexDirection: 'row-reverse', paddingLeft: 12, alignItems: 'center' }}>
                <TouchableOpacity
                    style={HomeStyle_.navBtn}
                    onPress={() => state.params.handleLogout()} >
                    <Image
                        style={[HomeStyle_.navImage, { marginRight: 0 }]}
                        resizeMode='contain'
                        source={require('../../assets/images/ic_logout_icon_new.png')} />
                </TouchableOpacity>
            </View>
        )


    }
}