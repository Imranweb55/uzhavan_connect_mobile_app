import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

export const useNetworkStatus = () => {
    const [networkStatus, setNetworkStatus] = useState({
        isConnected: true,
        isPoorConnection: false,
        justReconnected: false,
        wasDisconnected: false,
    });

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => {
            setNetworkStatus((prev) => {
                const wasDisconnected = !state.isConnected || prev.wasDisconnected;
                const justReconnected = state.isConnected && prev.wasDisconnected;

                if (justReconnected) {
                    setTimeout(() => {
                        setNetworkStatus((current) => ({
                            ...current,
                            justReconnected: false,
                        }));
                    }, 3000);
                }

                return {
                    isConnected: state.isConnected,
                    isPoorConnection:
                        state.type === 'cellular' &&
                        (state.details?.cellularGeneration === '2g' || state.details?.cellularGeneration === null),
                    justReconnected: justReconnected,
                    wasDisconnected: !state.isConnected,
                };
            });
        });

        return () => unsubscribe();
    }, []);

    return networkStatus;
};
