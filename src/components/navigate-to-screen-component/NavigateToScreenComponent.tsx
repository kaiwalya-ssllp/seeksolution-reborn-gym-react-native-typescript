import React from "react";
import { Image, Pressable, Text } from 'react-native';
import { GlobalColor, GlobalFontSize } from "../../context/globalstyles";
import NextIcon from '../../../assets/rightArrow.png'

const NavigateToScreenComponent = ({ text, onPress }: {
    text: any,
    onPress: any
}) => {
    return (
        <Pressable onPress={onPress} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "center", marginHorizontal: "8%", marginTop: '3%' }}>
            <Text style={{ fontSize: GlobalFontSize?.size_sm, fontWeight: '400', color:GlobalColor.white["light"] }}>{text}</Text>
            <Image source={NextIcon} style={{ height: 10, width: 5 }} tintColor={GlobalColor.white["light"]} />
        </Pressable>
    )
}

export default NavigateToScreenComponent;