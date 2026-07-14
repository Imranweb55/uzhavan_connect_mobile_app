import { useEffect, useState } from "react"
import { KeyboardAvoidingView, Platform, ScrollView, View, StatusBar, Keyboard } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { SafeAreaView } from "react-native-safe-area-context"

const KeyboardAvoidingContainer = ({ children, style, backgroundColor, isHeader = false, headerComp, isFooter, footerComp }) => {
    const navigation = useNavigation()
    const statusBarHeight = StatusBar.currentHeight
    const [offSet, setOffset] = useState(0)

    useEffect(() => {
        navigation.setOptions({ keyboardHandlingEnabled: false });
        const show = Keyboard.addListener("keyboardDidShow", () => {
            setOffset(0);
        });
        const hide = Keyboard.addListener("keyboardDidHide", () => {
            setOffset(-statusBarHeight);
        });
        return () => {
            show.remove();
            hide.remove();
        };
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: backgroundColor || '#FFFFFF' }}>
            {isHeader && (
                <View style={{ padding: 20 }}>
                    {headerComp}
                </View>
            )}
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={offSet}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[style, { flexGrow: 1 }]}>
                    {children}
                </ScrollView>
            </KeyboardAvoidingView>
            {isFooter && footerComp}
        </SafeAreaView>
    )
}

export default KeyboardAvoidingContainer