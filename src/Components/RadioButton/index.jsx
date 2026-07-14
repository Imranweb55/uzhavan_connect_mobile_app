import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { ColorPalatte } from '../../Themes';

const CustomRadioButton = ({ value, onChange, innerColor = ColorPalatte.primaryClr, outerColor = ColorPalatte.primaryClr }) => {
    return (
        <TouchableOpacity style={[radioStyles.outerCircle, { borderColor: outerColor }]} onPress={onChange}>
            {value && <View style={[radioStyles.innerCircle, { backgroundColor: innerColor }]} />}
        </TouchableOpacity>
    );
};

const radioStyles = StyleSheet.create({
    outerCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center'
    },
    innerCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
    }
});

export default CustomRadioButton;
