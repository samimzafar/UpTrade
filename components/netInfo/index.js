import { useNetInfo } from "@react-native-community/netinfo";
import { useEffect } from 'react';
import { setValue } from '../../../app/utilities/storageWrapper';
import { NETWORK_STATE } from "../../utilities/constants";
export const NetNetInfoWrapper = ({ }) => {
    const { isConnected } = useNetInfo();
    useEffect(() => {

        setValue(NETWORK_STATE, "" + isConnected);
        if (isConnected == false) {
            alert(`No internet connection`)
        }
    }, [isConnected])

    return null
} 