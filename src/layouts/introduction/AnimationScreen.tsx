import { Button, SafeAreaView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { GlobalColor } from "../../context/globalstyles";
import LottieView from 'lottie-react-native';
import { useEffect, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { Navigate, RootStackParamList } from "~/context/enum";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
const AnimationScreen = () => {
    type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
    const animation = useRef<LottieView>(null);
    const navigation = useNavigation<NavigationProp>();

    const handleAnimation = () => {
        console.log("Animation finished");
        // navigation.navigate(Navigate?.SLIDE_UP_ANIMATED_FLATLIST);
        navigation.navigate(Navigate?.CAROUSEL_SCREEN);
    }

    return (
        <SafeAreaView style={[styles.animationContainer, {
            backgroundColor: GlobalColor?.amber
        }]}>
            <LottieView
                onAnimationFinish={handleAnimation}
                autoPlay
                loop={false}
                ref={animation}
                style={{
                    width: '50%',
                    height: '50%',
                }}
                source={require('../../animation/Animation - 1745474356367.json')}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    animationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    buttonContainer: {
        paddingTop: 20,
    },
});

export default AnimationScreen;
