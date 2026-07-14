import React from 'react';
import { View, StatusBar, Platform, StyleSheet } from 'react-native';
import { ColorPalatte } from '../../Themes';

const StatusBarComp = ({
    backgroundColor = ColorPalatte.whiteClr,
    barStyle = 'dark-content',
    translucent = false,
    hidden = false
}) => {
    return (
        <>
            <StatusBar
                translucent={translucent}
                backgroundColor={backgroundColor}
                barStyle={barStyle}
                animated
                hidden={hidden}
            />
        </>
    );
};

export default StatusBarComp;
