import React from "react";
import { View, Image, StyleSheet, Text, Pressable } from 'react-native';
import BackIcon from '../../../assets/backArrow.png';
import { GlobalColor, GlobalFontSize } from "../../context/globalstyles";

const CommonHeader = ({ navigation, EditIcon, onPress, title }: {
    navigation?: any,
    EditIcon?: any,
    onPress?: any,
    title: any
}) => {
    return (
        <View style={{
            flexDirection: 'row', height: '7%', alignItems: "center", paddingHorizontal: '5%', backgroundColor: GlobalColor?.white["light"],
            shadowColor: GlobalColor?.lightGray,
            shadowOpacity: 0.5,
            shadowRadius: 5,
            shadowOffset: {
                height: 5,
                width: 5,
            },
            elevation: 3
        }}>
            {/* <Pressable onPress={() => navigation?.goBack()} style={{ flex: 0.2 }}>
                <Image source={BackIcon} style={{ height: 24, width: 24 }} />
            </Pressable> */}
            <View style={{ flex: 0.2 }}></View>
            <View style={{ flex: 0.6, alignItems: 'center' }}>
                <Text style={{ fontSize: GlobalFontSize?.size_smd, fontWeight: '500' }}>{title}</Text>
            </View>
            <Pressable onPress={onPress} style={{ flex: 0.2, alignItems: "flex-end" }}>
                <Image source={EditIcon} style={{ height: 20, width: 20 }} />
            </Pressable>
        </View>
    )
}

export default CommonHeader;