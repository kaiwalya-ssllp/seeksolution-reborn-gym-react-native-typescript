import React, { forwardRef } from "react";
import { Image, SafeAreaView, ScrollView, View, useColorScheme, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { GlobalColor } from "~/context/globalstyles";
import LogoIcon from '../../assets/reborn-fitness-logo.png'

interface CustomChildComponentProps {
    children: React.ReactNode;
}

const ChildComponent = forwardRef<View, CustomChildComponentProps>(({ children }, ref) => {
    const colorTheme = useColorScheme();
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: GlobalColor?.amber }} ref={ref}>
            {/*--------------- Keyboard avoiding view ----------------*/}
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                {/*---------------- Scroll view --------------*/}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                >
                    {/* Top Image */}
                    <View style={{ alignItems: 'center', paddingVertical: '20%' }}>
                        <Image source={LogoIcon} style={{ height: 70, width: 70 }} />
                    </View>

                    {/* Children */}
                    <View style={{
                        backgroundColor: GlobalColor?.white[colorTheme || 'dark'], padding: 20,
                        shadowColor: GlobalColor?.black[colorTheme || 'dark'],
                        shadowOpacity: 1,
                        shadowRadius: 5,
                        shadowOffset: {
                            height: 0,
                            width: 0,
                        },
                        elevation: 3,
                        marginVertical:'2%',
                        borderRadius: 20,
                        marginHorizontal:'5%'
                    }}>
                        {children}
                    </View>

                    {/* Bottom Image */}
                    {/* <View style={{ alignItems: 'center', backgroundColor:GlobalColor?.amber, paddingVertical:'40%' }}>
                    
                </View> */}
                </ScrollView>
                {/*---------------- Scroll view --------------*/}
            </KeyboardAvoidingView>
            {/*--------------- Keyboard avoiding view ----------------*/}

        </SafeAreaView>
    );
});

export default ChildComponent;
