import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, Text, StyleSheet, Image, View } from 'react-native';
import Globals from "../../utilities/globals";
import { CommonStyle_ } from "../../styles";
import { normalize } from '../../helpers/NormalizeSize';
import LinearGradient from 'react-native-linear-gradient';
import { gradientColors } from '../../utilities/colors';

class CustomButton extends Component {
	render() {
		const { text, onPress, isBorder, isImgBtn, isEnabled } = this.props;
		return (
			<TouchableOpacity disabled={!isEnabled} style={isEnabled ? CommonStyle_.button : CommonStyle_.disableButton}
				onPress={() => onPress()}
			>

				{isImgBtn && <LinearGradient colors={gradientColors} style={{
					borderRadius: normalize(25),
					width: '100%',

				}}>
					<View style={{
						width: '100%',
						alignItems: 'center',
						justifyContent: 'center',
						height: normalize(45)

					}}>

						<Image style={{
							width: normalize(28),
							height: normalize(17),
							justifyContent: 'center',
							opacity: isEnabled ? 1 : 0.5,
							marginTop: 9,
							marginBottom: 9,
							transform: [{ rotate: "180deg" }]
						}}
							resizeMode='contain'
							source={require('../../assets/images/ic_next.png')} />
					</View>
				</LinearGradient>}

				{/* {!isImgBtn && <Text style={isEnabled? CommonStyle_.buttonText : CommonStyle_.disableButtonText}>{text}</Text>} */}

			</TouchableOpacity>
		);
	}
}

CustomButton.propTypes = {
	isEnabled: PropTypes.bool.isRequired,
	text: PropTypes.string,
	onPress: PropTypes.func.isRequired,
	isBorder: PropTypes.bool,
	isImgBtn: PropTypes.bool
};

export default CustomButton;