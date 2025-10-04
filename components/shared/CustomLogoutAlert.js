import React from 'react';
import { StyleSheet, Modal, View, Text, TouchableOpacity, Image } from 'react-native';
import PropTypes from "prop-types";
import { HomeStyle_ } from '../../styles';

export default class CustomLogoutAlert extends React.Component {

    onNegativeButtonPress = () => {
        this.props.onPressNegativeButton();
    };

    onPositiveButtonPress = () => {
        this.props.onPressPositiveButton();
    };

    render() {
        return (
            <Modal
                visible={this.props.displayAlert}
                transparent={true}
                animationType={"fade"}>
                <View style={{
                    flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00000088'
                }}>


                    <View style={styles.Alert_Main_View}>

                        <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                            <Image resizeMode='contain' source={require('../../assets/images/ic_logout_orange.png')} />
                        </View>


                        {/* <View style={{ width: '100%', height: 1, backgroundColor: '#FFE8D1' }} /> */}


                        <Text style={styles.Alert_Message}>  {`${this.props.alertMessageText}`} </Text>


                        <View style={{ width: '100%', height: 1, backgroundColor: '#fff' }} />


                        <View style={{ flexDirection: 'row', height: '25%', backgroundColor: '#E25A2A', borderBottomLeftRadius: 7, borderBottomRightRadius: 7 }}>
                            {this.props.showNegativeBtn &&

                                <TouchableOpacity
                                    style={styles.buttonStyle}
                                    onPress={this.onNegativeButtonPress}
                                    activeOpacity={0.7}
                                >
                                    <Image
                                        style={{ alignSelf: 'center' }}
                                        source={require('../../assets/images/ic_cross_white.png')} />
                                    {/* <Text style={styles.TextStyle}> {this.props.negativeButtonText} </Text> */}

                                </TouchableOpacity>
                            }
                            {this.props.showNegativeBtn &&
                                <View style={{ width: 1, height: '100%', backgroundColor: '#fff' }} />
                            }
                            <TouchableOpacity
                                style={styles.buttonStyle}
                                onPress={this.onPositiveButtonPress}
                                activeOpacity={0.7}
                            >
                                <Image
                                    style={{ alignSelf: 'center' }}
                                    source={require('../../assets/images/ic_tick_white.png')} />

                                {/* <Text style={styles.TextStyle}> {this.props.positiveButtonText} </Text> */}

                            </TouchableOpacity>




                        </View>

                    </View>

                </View>

            </Modal>
        );
    }
}

CustomLogoutAlert.propTypes = {
    displayAlert: PropTypes.bool,
    displayAlertIcon: PropTypes.bool,
    alertTitleText: PropTypes.string,
    alertMessageText: PropTypes.string,
    displayPositiveButton: PropTypes.bool,
    positiveButtonText: PropTypes.string,
    displayNegativeButton: PropTypes.bool,
    negativeButtonText: PropTypes.string,
    onPressPositiveButton: PropTypes.func,
    onPressNegativeButton: PropTypes.func,
    operationToPerform: PropTypes.func,
    showNegativeBtn: PropTypes.bool
}

CustomLogoutAlert.defaultProps = {
    showNegativeBtn: true
}

// export default CustomAlertComponent;

const styles = StyleSheet.create({
    MainContainer: {

        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // marginTop: (Platform.OS == 'ios') ? 20 : 0

    },

    Alert_Main_View: {

        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        height: 220,
        width: '80%',
        borderRadius: 7,

    },

    Alert_Title: {

        fontSize: 25,
        color: "#707070",
        textAlign: 'center',
        padding: 10,
        height: '32%'

    },

    Alert_Message: {

        fontSize: 20,
        color: "#707070",
        textAlign: 'center',
        padding: 12,
        height: '48%',
        textAlign: 'center',

    },

    buttonStyle: {

        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },

    TextStyle: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600'
    }

});