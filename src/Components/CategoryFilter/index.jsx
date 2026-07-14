import React, { useState, useCallback } from 'react';
import { FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Typo } from '../../Components';
import { ColorPalatte } from '../../Themes';

const CategorySelector = ({ categories = [], onSelect }) => {
    const [selectedItem, setSelectedItem] = useState({ id: 'all' });

    const handlePress = useCallback(
        (item) => {
            setSelectedItem(item);
            if (onSelect) {
                onSelect(item);
            }
        },
        [onSelect]
    );

    const renderItem = ({ item }) => {
        const isSelected = item?.id === selectedItem?.id;
        return (
            <TouchableOpacity onPress={() => handlePress(item)} style={[styles.categoryContainer, isSelected && { backgroundColor: ColorPalatte.primaryClr }]}>
                <Typo title={item.name} style={isSelected && { color: ColorPalatte.whiteClr }} />
            </TouchableOpacity>
        );
    };

    return (
        <FlatList
            data={categories}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    categoryContainer: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24,
        backgroundColor: ColorPalatte.bgClr,
        marginRight: 10,
    },
});

export default CategorySelector;
