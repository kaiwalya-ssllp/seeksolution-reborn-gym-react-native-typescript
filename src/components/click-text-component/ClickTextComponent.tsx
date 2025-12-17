import React from 'react'
import { SafeAreaView, View, Text, Pressable, Image, StyleSheet, ScrollView, ActivityIndicator, useColorScheme } from 'react-native'
import { GlobalColor, GlobalFontSize } from '~/context/globalstyles';

interface CustomProps {
    title: string;
    titleOne: string;
    onPress?: any;
    loading?: boolean;
    style?:any
}

const ClickTextComponent: React.FC<CustomProps> = ({
    title,
    titleOne,
    onPress,
    loading,
    style
}) => {
    const colorTheme = useColorScheme();
    console.log("onPress", onPress);

    const styles = StyleSheet.create({
        viewOfTextTwoAndThree: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: "center",
            gap: 5,
        },
        txtTwo: {
            fontSize: GlobalFontSize.size_sm,
            lineHeight: 24,
            fontWeight: '400',
            textAlign: 'center',
            color: GlobalColor.black[colorTheme || 'dark'],
            marginTop: '4%'
        },
    });

    return (
        <View style={[styles.viewOfTextTwoAndThree,style]}>
            {
                loading ?
                    <ActivityIndicator size={'small'} color={GlobalColor.amber} />
                    : ""
            }
            <Text style={styles.txtTwo}>
                {title}
            </Text>
            <Text onPress={onPress} style={[styles.txtTwo, { color: GlobalColor.black[colorTheme || 'dark'] }]}>
                {titleOne}
            </Text>
        </View>
    )
}

export default ClickTextComponent;