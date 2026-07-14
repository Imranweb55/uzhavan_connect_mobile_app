import { useState, useEffect } from "react";
import { Keyboard } from "react-native";

export function useKeyboard() {
    const [keyboardInfo, setKeyboardInfo] = useState({
        isVisible: false,
        height: 0,
    });

    useEffect(() => {
        const showListener = Keyboard.addListener("keyboardDidShow", (event) => {
            setKeyboardInfo({
                isVisible: true,
                height: event.endCoordinates.height,
            });
        });

        const hideListener = Keyboard.addListener("keyboardDidHide", () =>
            setKeyboardInfo({ isVisible: false, height: 0 })
        );

        return () => {
            showListener.remove();
            hideListener.remove();
        };
    }, []);

    return keyboardInfo;
}
