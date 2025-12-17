import { Pressable, Text, useColorScheme, View } from "react-native"
import { GlobalColor, GlobalFontSize, globalStyles } from "../../context/globalstyles"
import { Navigate } from "../../context/enum";
import Checkbox from "~/components/checkbox-component/Checkbox";

const RememberMeAndForgotPasswordLayout = ({ TickIcon, isChecked, handleIschecked, navigation }: {
    TickIcon: any,
    isChecked: boolean,
    handleIschecked: () => void;
    navigation: any
}) => {
    const colorTheme = useColorScheme();
    return (

        <View style={{ flexDirection: "row", justifyContent: 'space-between', marginTop: '3%', marginHorizontal: '5%' }}>
            <View style={{ flexDirection: 'row', gap: 7, alignItems: "center" }}>
                <Checkbox TickIcon={TickIcon} isChecked={isChecked} setIsChecked={handleIschecked} />
                <Text style={{ fontSize: GlobalFontSize.size_sm, fontWeight: '400', color: GlobalColor?.black[colorTheme || 'dark'] }}>Remember Me</Text>
            </View>
            <Pressable style={{ alignSelf: "flex-end" }} onPress={() => { navigation?.navigate(Navigate?.FORGOT_PASSWORD_SCREEN) }}>
                <Text style={{ fontSize: GlobalFontSize?.size_sm, color: GlobalColor.black[colorTheme || 'dark'] }}>Forgot Password?</Text>
            </Pressable>
        </View>

    )
}

export default RememberMeAndForgotPasswordLayout;