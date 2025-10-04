import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

function useNetInfoStatusHook() {
    const [isInternetReachable, setIsInternetReachable] = useState(null);

    useEffect(() => {
        const checkInternetConnectivity = async () => {
            const state = await NetInfo.fetch();
            setIsInternetReachable(state.isInternetReachable);
        };

        checkInternetConnectivity();
    }, []);

    return isInternetReachable;
}

export default useNetInfoStatusHook