import React from 'react';
import { View } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const CategoryLoader = () => {
    return (
        <View style={{ flexDirection: 'row' }}>
            <SkeletonPlaceholder borderRadius={8}>
                <View style={{ flexDirection: 'row' }}>
                    {Array.from({ length: 10 }).map((_, index) => (
                        <View
                            key={index}
                            style={{
                                width: 100,
                                height: 40,
                                borderRadius: 8,
                                marginRight: index !== 9 ? 10 : 0,
                            }}
                        />
                    ))}
                </View>
            </SkeletonPlaceholder>
        </View>
    );
};

export default CategoryLoader;
