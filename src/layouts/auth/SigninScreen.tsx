import React, { useRef, useState } from 'react';
import { View } from "react-native";
import TickIcon from '../../../assets/check.png';
import { Navigate } from '../../context/enum';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TextInputComponent from '~/components/text-input-component/TextinputComponent';
import PasswordComponent from '~/components/password-component/PasswordComponent';
import RememberMeAndForgotPasswordLayout from './RememberMeAndForgotPasswordLayout';
import CustomButtonComponent from '~/components/custom-button-component/CustomButtonComponent';
import ChildComponent from '~/components/ChildComponent';
import ClickTextComponent from '~/components/click-text-component/ClickTextComponent';

const SigninScreen = ({navigation}:any) => {
  const viewRef = useRef(null);
    // const api = new SeekSolutionApi();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [state, setState] = React.useState({
        email: "",
        password: "",
    })

    const [error, setError] = React.useState({
        errorEmail: "",
        errorPassword: "",
    })

    const [isChecked, setIsChecked] = useState(false);
    const handleIschecked = () => {
        setIsChecked(!isChecked)
    }


    const [loading, setLoading] = useState(false);

    const handleInputState = (name: string, value: string) => {
        if (name === 'email') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorEmail: 'Email is required' }));
            } else if (!emailRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorEmail: 'Please enter a valid email address' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorEmail: "" }));
            }
        }
        if (name === 'password') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password is required' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorPassword: "" }));
            }
        }
        setState((oldState) => ({ ...oldState, [name]: value }));
    };


    const LoginApi = async () => {
        // const { email, password } = state
        // if (email.trim().length === 0 || email.trim().length === null) {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: 'Email is required' }));
        //     return;
        // } else if (!emailRegex.test(email)) {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: 'Please enter a valid email address' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: "" }));
        // }

        // if (password.trim().length === 0 || password.trim().length === null) {
        //     setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password is required' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorPassword: "" }));
        // }
        // setLoading(true);
        navigation?.navigate(Navigate?.BOTTOM_TAB_NAVIGATION)
        return;
        // try {
        //     const apiRes = await api.Student.signin(email,password);
        //     if(apiRes){
        //         console.log("apiRes==>",apiRes);
        //         // await AsyncStorage.setItem(UserApi.USER_TOKEN, apiRes?.accessToken);
        //         navigation?.navigate(Navigate?.BOTTOM_TAB_NAVIGATION)
        //     }
        // } catch (error) {
        //     console.log(error);
        //     setLoading(false)
        // }
    }

    return (

        <ChildComponent ref={viewRef}>
            <TextInputComponent
                viewContainerTextInputStyle={{ marginHorizontal: '5%' }}
                title="Email"
                value={state.email}
                onChangeText={(e: string) => handleInputState("email", e)}
                error={error.errorEmail}
            />

            <PasswordComponent style={{ marginHorizontal: '5%' }}
                title="Password"
                value={state.password}
                onChangeText={(e: string) => handleInputState("password", e)}
                error={error.errorPassword}
            />
            <RememberMeAndForgotPasswordLayout navigation={navigation} TickIcon={TickIcon} isChecked={isChecked} handleIschecked={handleIschecked}/>
            <CustomButtonComponent 
            onPress={LoginApi} loading={loading}
            style={{marginTop:'15%'}} title={"Login"} colors={["#FFBF00", "#EADDCA"]} />
            <ClickTextComponent onPress={() => navigation.replace(Navigate.SIGN_UP_SCREEN)} title="Don’t have an account?" titleOne="Register Now" />
        </ChildComponent>

    )
}
export default SigninScreen;