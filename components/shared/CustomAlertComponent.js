import React from 'react';
import { StyleSheet, Modal, View, Text, TouchableOpacity, Image } from 'react-native';
import PropTypes from "prop-types";

export default class CustomAlertComponent extends React.Component {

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
                <View style={styles.mainOuterComponent}>
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 10,


                    }}>
                        <View style={{ marginTop: -40, alignSelf: 'center' }}>
                            <Image
                                style={{ width: 80, height: 80 }}
                                resizeMode='contain'
                                source={require('./../../assets/images/ic_sucess_icon.png')}
                            />
                        </View>

                        <View style={styles.mainContainer}>

                            {/* First ROw - Alert Icon and Title */}
                            <View style={styles.topPart}>
                                {/* {
                                this.props.displayAlertIcon
                                &&
                                // <Image
                                //     source={require('./images/ic_notification.png')}
                                //     resizeMode={'contain'}
                                //     style={styles.alertIconStyle}
                                // />
                            } */}
                                <Text style={styles.alertTitleTextStyle}>
                                    {`${this.props.alertTitleText}`}
                                </Text>
                            </View>
                            {/* Second Row - Alert Message Text */}
                            <View style={styles.middlePart}>
                                <Text style={styles.alertMessageTextStyle}>
                                    {`${this.props.alertMessageText}`}
                                </Text>
                            </View>
                            {/* Third Row - Positive and Negative Button */}
                            <View style={styles.bottomPart}>
                                {
                                    this.props.displayPositiveButton
                                    &&
                                    <TouchableOpacity
                                        onPress={this.onPositiveButtonPress}
                                        style={styles.alertMessageButtonStyle} >
                                        <Text style={styles.alertMessageButtonTextStyle}>{this.props.positiveButtonText}</Text>
                                    </TouchableOpacity>
                                }
                                {
                                    this.props.displayNegativeButton
                                    &&
                                    <TouchableOpacity
                                        onPress={this.onNegativeButtonPress}
                                        style={styles.alertMessageButtonStyle}>
                                        <Text style={styles.alertMessageButtonTextStyle}>{this.props.negativeButtonText}</Text>
                                    </TouchableOpacity>
                                }
                            </View>
                        </View>

                    </View>

                </View>
            </Modal>
        );
    }
}

CustomAlertComponent.propTypes = {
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
}

// export default CustomAlertComponent;

const styles = StyleSheet.create({
    mainOuterComponent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#00000088'
    },
    mainContainer: {
        flexDirection: 'column',
        width: '80%',
        justifyContent: 'center',
        alignItems: 'center',
        // borderWidth: 2,
        // borderColor: '#FF0000',
        borderRadius: 10,
        padding: 4,
        paddingBottom: 20
    },
    topPart: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        // borderWidth: 1,
        // borderColor: '#00FF00',
        paddingHorizontal: 2,

        marginTop: 23
    },
    middlePart: {
        width: '100%',
        // borderWidth: 1,
        // borderColor: '#FF6600',
        color: '#707070',
        fontSize: 16,
    },
    bottomPart: {
        width: '100%',
        // borderWidth: 1,
        // borderColor: '#0066FF',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 24
    },
    alertIconStyle: {
        // borderWidth: 1,
        // borderColor: '#cc00cc',
        height: 35,
        width: 35,
    },
    alertTitleTextStyle: {
        flex: 1,
        textAlign: 'center',
        color: "#707070",
        fontSize: 25,
        fontWeight: 'bold',
        // borderWidth: 1,
        // borderColor: '#660066',
        padding: 2,
        marginHorizontal: 2
    },
    alertMessageTextStyle: {
        color: '#707070',
        textAlign: 'center',
        fontSize: 19,

    },
    alertMessageButtonStyle: {
        width: '40%',
        elevation: 5,
        borderRadius: 4,
        backgroundColor: '#D9621E',
        justifyContent: 'center',
        alignItems: 'center',
    },
    alertMessageButtonTextStyle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginTop: 8,
        marginBottom: 8,
        marginStart: 12,
        marginEnd: 12

    },

});