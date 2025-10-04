import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Image, Dimensions, View, Text, TextInput, StyleSheet } from 'react-native';
import Globals from "../../utilities/globals";
import { CommonStyle_ } from "../../styles";
import { strings, isRTL } from '../../locales/i18n';
import { setValue, getValue } from '../../utilities/storageWrapper';
import { normalize } from '../../helpers/NormalizeSize';


const { width, height } = Dimensions.get("window");
const ELEMENT_WIDTH = width - 40;
const ELEMENT_WIDTH1 = width - 80;

class CustomInputUpdated extends Component {

    render() {
        var text = ''
        const { label, icon, errMessage, isShortWidth, autoCapitalize, placeholder, returnKeyType, keyboardType, value, refers,
            autoCorrect, secureTextEntry, numberOfLines, backgroundStyle, iconStyle, multiline, onSubmitEditing, onChangeText, isValid, maxLength, selectTextOnFocus, editable, textStyle, titleStyle } = this.props;
        // console.log('Img Height: ' + icon.naturalHeight)
        // console.log('Img Width: ' + icon.naturalWidth)

        return (
            // <TouchableOpacity style={CommonStyle_.button}
            // onPress={() => onPress()}
            // >
            //  <Text style={CommonStyle_.buttonText}>{text}</Text>
            // </TouchableOpacity>
            <View style={[backgroundStyle, {
                backgroundColor: 'transparent',
                width: ELEMENT_WIDTH1,
                justifyContent: 'center'
            }]}>
                <View style={{ flex: 1, flexDirection: 'row', backgroundColor: 'transparent', marginTop: 0, }}>
                    <Text style={[CommonStyle_.inputFieldLabel, { flex: 1, marginTop: normalize(19) }]}>{label}</Text>
                    <Text style={[CommonStyle_.inputFieldLabel, { textAlign: 'right', flex: 1, marginTop: normalize(19) }]}>PKR</Text>
                </View>
                <TextInput
                    maxLength={maxLength}
                    style={[CommonStyle_.inputField]}
                    autoCapitalize={autoCapitalize}
                    placeholder={placeholder}
                    errMessage={errMessage}
                    placeholderTextColor='gray'
                    autoCorrect={autoCorrect}
                    multiline={multiline}
                    secureTextEntry={secureTextEntry}
                    returnKeyType={returnKeyType}
                    onSubmitEditing={(e) => onSubmitEditing(e)}
                    keyboardType={keyboardType}
                    value={value}
                    ref={refers}
                    numberOfLines={numberOfLines}
                    editable={editable}
                    selectTextOnFocus={selectTextOnFocus}
                    clearButtonMode="never"
                    onChangeText={(text) => onChangeText(text)}
                />
                {!isValid && <Text style={CommonStyle_.inputFieldMsgError}>{errMessage}</Text>}
            </View>
        );
    }
}

CustomInputUpdated.propTypes = {
    label: PropTypes.string.isRequired,
    errMessage: PropTypes.string,
    autoCapitalize: PropTypes.string,
    placeholder: PropTypes.string,
    returnKeyType: PropTypes.string,
    keyboardType: PropTypes.string,
    value: PropTypes.string,
    refers: PropTypes.string,
    autoCorrect: PropTypes.bool,
    isShortWidth: PropTypes.bool,
    isValid: PropTypes.bool,
    secureTextEntry: PropTypes.bool,
    onSubmitEditing: PropTypes.func,
    onChangeText: PropTypes.func,
    maxLength: PropTypes.number,
    editable: PropTypes.bool,
    selectTextOnFocus: PropTypes.bool,
    icon: PropTypes.number,
    multiline: PropTypes.bool,
    numberOfLines: PropTypes.number,
    textStyle: PropTypes.object,
    titleStyle: PropTypes.object,
    backgroundStyle: PropTypes.object,
    iconStyle: PropTypes.object,

    // ref: PropTypes.func
};

const defaultStyles = StyleSheet.create({
    viewContainer: {
        alignSelf: 'stretch',
    },
    chevronContainer: {
        flex: 1,
        flexDirection: 'row',
        marginLeft: 15,
    },
    chevron: {
        width: 15,
        height: 15,
        backgroundColor: 'transparent',
        borderTopWidth: 1.5,
        borderTopColor: '#D0D4DB',
        borderRightWidth: 1.5,
        borderRightColor: '#D0D4DB',
    },
    chevronUp: {
        transform: [{ translateY: 17 }, { rotate: '-45deg' }],
    },
    chevronDown: {
        transform: [{ translateY: 8 }, { rotate: '135deg' }],
    },
    chevronActive: {
        borderTopColor: '#007AFE',
        borderRightColor: '#007AFE',
    },
    icon: {
        position: 'absolute',
        backgroundColor: 'transparent',
        borderTopWidth: 10,
        borderTopColor: 'gray',
        borderRightWidth: 10,
        borderRightColor: 'transparent',
        borderLeftWidth: 10,
        borderLeftColor: 'transparent',
        width: 0,
        height: 0,
        top: 20,
        right: 10,
    },
    modalViewTop: {
        flex: 1,
    },
    modalViewMiddle: {
        height: 44,
        zIndex: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#EFF1F2',
        borderTopWidth: 0.5,
        borderTopColor: '#919498',
    },
    modalViewBottom: {
        height: 215,
        justifyContent: 'center',
        backgroundColor: '#D0D4DB',
    },
    done: {
        color: '#007AFE',
        fontWeight: 'bold',
        padding: 10,
        fontSize: 18,
    },
    underline: {
        borderTopWidth: 1,
        borderTopColor: '#888988',
        marginHorizontal: 4,
    },
    headlessAndroidPicker: {
        position: 'absolute',
        top: 0,
        width: 1000,
        height: 1000,
        color: 'transparent',
    },
});

export default CustomInputUpdated;