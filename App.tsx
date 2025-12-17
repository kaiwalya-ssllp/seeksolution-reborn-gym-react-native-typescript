import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import "./global.css";
import { Navigate } from './src/context/enum';
import AnimationScreen from './src/layouts/introduction/AnimationScreen';
import SigninScreen from '~/layouts/auth/SigninScreen';
import SignupScreen from '~/layouts/auth/SignupScreen';
import CarouselScreen from '~/layouts/auth/CarouselScreen';
import BottomTabNavigation from '~/layouts/navigation/BottomTabNavigation';
import { enableScreens } from 'react-native-screens';
import SlideUpAnimatedFlatlist from '~/layouts/user/SlideUpAnimatedFlatlist';
import SlideLeftAnimatedFlatlist from '~/layouts/user/SlideLeftAnimatedFlatlist';
enableScreens(true);

export default function App() {
    const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer >
    <Stack.Navigator screenOptions={{headerShown:false}}>  
        <Stack.Screen name={Navigate?.SPLASH_SCREEN} component={AnimationScreen} />
        <Stack.Screen name={Navigate?.SIGN_IN_SCREEN} component={SigninScreen} />
        <Stack.Screen name={Navigate?.SIGN_UP_SCREEN} component={SignupScreen} />
        <Stack.Screen name={Navigate?.CAROUSEL_SCREEN} component={CarouselScreen} />
        <Stack.Screen name={Navigate?.BOTTOM_TAB_NAVIGATION} component={BottomTabNavigation} />
        <Stack.Screen name={Navigate?.SLIDE_UP_ANIMATED_FLATLIST} component={SlideUpAnimatedFlatlist} />
        <Stack.Screen name={Navigate?.SLIDE_LEFT_ANIMATED_FLATLIST} component={SlideLeftAnimatedFlatlist} />
        {/* <Stack.Screen name={Navigate?.ONBOARDING_SCREEN} component={OnboardingScreen} />
        <Stack.Screen name={Navigate?.CHOOSE_YOUR_INTEREST} component={ChooseYourInterestScreen} />
        <Stack.Screen name={Navigate?.FORGOT_PASSWORD_SCREEN} component={ForgotPasswordScreen} />
        <Stack.Screen name={Navigate?.ENTER_OTP_SCREEN} component={EnterOtpScreen} />
        <Stack.Screen name={Navigate?.RESET_PASSWORD_SCREEN} component={ResetPasswordScreen} />
        <Stack.Screen name={Navigate?.RESET_PASSWORD_SUCCESSFULLY_SCREEN} component={ResetPasswordSuccessfullyScreen} />
        <Stack.Screen name={Navigate?.BOTTOM_TAB_NAVIGATION} component={BottomTabNavigation} />
        <Stack.Screen name={Navigate?.QUIZ_SCREEN} component={QuizScreen} />
        <Stack.Screen name={Navigate?.PROFILE_SCREEN} component={ProfileScreen} />
        <Stack.Screen name={Navigate?.EDIT_PROFILE_SCREEN} component={EditProfileScreen} />
        <Stack.Screen name={Navigate?.VIDEO_PLAY_BACK_OPTION_SCREEN} component={VideoPlaybackOptionScreen} />
        <Stack.Screen name={Navigate?.LEARNING_FOR_YOUR_CAREER_SCREEN} component={LearningForYourCareerScreen} />
        <Stack.Screen name={Navigate?.QUIZ_TEST_SCREEN} component={QuizTestScreen} />
        <Stack.Screen name={Navigate?.SCORE_SCREEN} component={ScoreScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}