import React, { Component } from 'react';
import {
	StyleSheet, StatusBar,
	View, Platform,
	Modal,
	ActivityIndicator
} from 'react-native';
import PropTypes from 'prop-types';
import commonStyle from '../styles/commonStyle';
import anim from '../assets/animation/loader_animation.json';
import { CommonStyle_ } from '../styles';

class Loader extends Component {



	componentDidMount() {
		// this.animation.play();
	}

	render() {
		var text = ''
		const { isLoading } = this.props;

		// if (this.props.label == strings(Booking Render:'sign_in.email_label')) {
		// 	var email = getValue('USER_EMAIL');
		// console.log("Loader init " + isLoading);
		// }

		return (

			<View
				style={commonStyle.loaderOverlay}>
				<View
					style={commonStyle.loaderOverlayIn}>
				</View>
				<View>
                <ActivityIndicator size="large" color="#2699FB" />
					{/* <Animation
						// ref={animation => {
						// 		// animation.play();
						// 	this.animation = animation;
						// }}
						style={CommonStyle_.loaderAnimation}
						autoPlay = {true}
						loop = {true}
						// play={true}
						// loop={true}
						source={anim}
					/> */}
				</View>
			</View>
		);
	}
}

Loader.propTypes = {
	isLoading: PropTypes.bool
};

export default Loader;