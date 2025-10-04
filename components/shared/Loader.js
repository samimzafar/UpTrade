import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import commonStyle from '../../styles/commonStyle';
import { DotIndicator } from 'react-native-indicators';

class Loader extends Component {

	componentDidMount() {
	}

	render() {
		var text = ''
		const { isLoading } = this.props;

		// if (this.props.label == strings(Booking Render:'sign_in.email_label')) {
		// 	var email = getValue('USER_EMAIL');
		// console.log("Loader init " + isLoading);
		// }

		return (
			<View style={commonStyle.loaderOverlay}>
				<View style={commonStyle.loaderOverlayIn} />
				<View>
					<DotIndicator color='#E25A2A' />
				</View>
			</View>
		);
	}
}

Loader.propTypes = {
	isLoading: PropTypes.bool
};

export default Loader;