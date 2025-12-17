import React from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GlobalColor, GlobalFontSize } from '../../context/globalstyles';
import DummyIcon from "../../../assets/dummy.png";
import MailIcon from "../../../assets/mail.png";
import EditIcon from '../../../assets/edit.png';
import { Navigate } from '../../context/enum';
import ImgTwo from '../../../assets/img-two.jpg'
import NavigateToScreenComponent from '~/components/navigate-to-screen-component/NavigateToScreenComponent';
import CommonHeader from '~/components/header/CommonHeader';

const ProfileScreen = ({ navigation }: {
    navigation: any
}) => {
    return (
        <SafeAreaView>
            <Image source={ImgTwo} style={StyleSheet.absoluteFillObject} blurRadius={40}/>
            <CommonHeader title={"My Profile"}  EditIcon={EditIcon} navigation={navigation} />
            {/*---------------- Scroll view --------------*/}
            <ScrollView style={{ height: '93%' }} showsVerticalScrollIndicator={false}>
                <Image source={DummyIcon} style={{ height: 90, width: 90, alignSelf: 'center', marginTop: "15%" }} />
                <Text style={{ textAlign: "center", marginTop: '2%', fontSize: GlobalFontSize?.size_smd, fontWeight: '500', color: GlobalColor?.amber}}>XYZ</Text>
                <View style={{ alignSelf: 'center', flexDirection: 'row', marginTop: '2%', alignItems: "center", gap: 5 }}>
                    <Image source={MailIcon} style={{ height: 12, width: 15 }} tintColor={GlobalColor.amber}/>
                    <Text style={{ textAlign: "center", fontSize: GlobalFontSize?.size_sm, fontWeight: '400', color: GlobalColor?.textLightGray }}>xyz@gmail.com</Text>
                </View>
                {/* ----------------  How you use Reborn-Gym ------------- */}
                <Text style={{ marginTop: '7%', fontSize: GlobalFontSize?.size_base, fontWeight: '600', marginHorizontal: '8%', color: GlobalColor?.amber }}>Reborn-Gym</Text>
                <NavigateToScreenComponent onPress={() => console.log()}  text={"Notifications"} />
                <NavigateToScreenComponent onPress={() => console.log()}  text={"Saved Content"} />
                {/* ----------------  How you use Reborn-Gym ------------- */}

                {/* ----------------  Account Settings ------------- */}
                <Text style={{ marginTop: '7%', fontSize: GlobalFontSize?.size_base, fontWeight: '600', marginHorizontal: '8%', color: GlobalColor?.amber }}>Account Settings</Text>
                <NavigateToScreenComponent onPress={() => console.log()} text={"Password & security"} />
                <NavigateToScreenComponent onPress={() => console.log()} text={"Email notification preferences"} />
                {/* ----------------  Account Settings ------------- */}

                {/* ----------------  Help and support ------------- */}
                <Text style={{ marginTop: '7%', fontSize: GlobalFontSize?.size_base, fontWeight: '600', marginHorizontal: '8%', color: GlobalColor?.amber }}>Help and support</Text>
                <NavigateToScreenComponent onPress={() => console.log()} text={"About"} />
                <NavigateToScreenComponent onPress={() => console.log()} text={"Help"} />
                {/* ----------------  Help and support ------------- */}
            </ScrollView>
            {/*---------------- Scroll view --------------*/}
        </SafeAreaView>
    )
}

export default ProfileScreen