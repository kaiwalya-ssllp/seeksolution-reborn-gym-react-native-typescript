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

const SignupScreen = ({ navigation }: any) => {
    const viewRef = useRef(null);
    // const api = new SeekSolutionApi();
    const nameRegex = /^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?:(?=.*\d)|(?=.*[^\w\s])).*(?=.*[a-z])(?=.*[A-Z]).{6,20}$/;

    const [state, setState] = React.useState({
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
        password: "",
        confirmPassword: "",
    })

    const [error, setError] = React.useState({
        errorFirstName: "",
        errorLastName: "",
        errorEmail: "",
        errorContactNumber: "",
        errorPassword: "",
        errorConfirmPassword: "",
    })
    const [loading, setLoading] = useState(false);

    const handleInputState = (name: string, value: string) => {
        if (name === 'firstName') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorFirstName: 'First Name is required' }));
            } else if (!nameRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorFirstName: 'Please enter a valid first name' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorFirstName: "" }));
            }
        }
        if (name === 'lastName') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorLastName: 'Last Name is required' }));
            } else if (!nameRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorLastName: 'Please enter a valid last name' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorLastName: "" }));
            }
        }
        if (name === 'email') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorEmail: 'Email is required' }));
            } else if (!emailRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorEmail: 'Please enter a valid email address' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorEmail: "" }));
            }
        }
        if (name === 'contactNumber') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorContactNumber: 'Contact number is required' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorContactNumber: "" }));
            }
        }
        if (name === 'password') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password is required' }));
            } else if (!passwordRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password should contain :- 1 Uppercase, 1 Lowercase, 1 digit or symbol and 6-20 characters' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorPassword: "" }));
            }
        }
        if (name === 'confirmPassword') {
            if (value.trim().length === 0 || value.trim().length === null) {
                setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Confirm Password is required' }));
            } else if (!passwordRegex.test(value)) {
                setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Password should contain :- 1 Uppercase, 1 Lowercase, 1 digit or symbol and 6-20 characters' }));
            } else if (state.password !== value) {
                setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Password and confirm password should be same' }));
            } else {
                setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: "" }));
            }
        }
        setState((oldState) => ({ ...oldState, [name]: value }));
    };

    const handleSignUp = async () => {
        navigation?.navigate(Navigate?.CHOOSE_YOUR_INTEREST)

        return;
        // const { firstName, lastName, email, contactNumber, password, confirmPassword } = state

        // if (firstName.trim().length === 0 || firstName.trim().length === null) {
        //     setError(prevErrors => ({ ...prevErrors, errorFirstName: 'First Name is required' }));
        //     return;
        // } else if (!nameRegex.test(firstName)) {
        //     setError(prevErrors => ({ ...prevErrors, errorFirstName: 'Please enter a valid first name' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorFirstName: "" }));
        // }

        // if (lastName.trim().length === 0 || lastName.trim().length === null) {
        //     setError(prevErrors => ({ ...prevErrors, errorLastName: 'First Name is required' }));
        //     return;
        // } else if (!nameRegex.test(lastName)) {
        //     setError(prevErrors => ({ ...prevErrors, errorLastName: 'Please enter a valid first name' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorLastName: "" }));
        // }

        // if (email.trim().length === 0 || email.trim().length === null) {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: 'Email is required' }));
        //     return;
        // } else if (!emailRegex.test(email)) {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: 'Please enter a valid email address' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorEmail: "" }));
        // }

        // if (!contactNumber) {
        //     setError(prevErrors => ({ ...prevErrors, errorContactNumber: 'Contact number is required' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorContactNumber: "" }));
        // }

        // if (
        //     password.trim().length === 0 ||
        //     password.trim().length === null
        // ) {
        //     setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password is required' }));
        //     return;
        // } else if (!passwordRegex.test(password)) {
        //     setError(prevErrors => ({ ...prevErrors, errorPassword: 'Password should contain :- 1 Uppercase, 1 Lowercase, 1 digit or symbol and 6-20 characters' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorPassword: "" }));
        // }

        // if (
        //     confirmPassword.trim().length === 0 ||
        //     confirmPassword.trim().length === null
        // ) {
        //     setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Confirm Password is required' }));
        //     return;
        // } else if (!passwordRegex.test(confirmPassword)) {
        //     setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Password should contain :- 1 Uppercase, 1 Lowercase, 1 digit or symbol and 6-20 characters' }));
        //     return;
        // } else if (state.password !== confirmPassword) {
        //     setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: 'Password and confirm password should be same' }));
        //     return;
        // } else {
        //     setError(prevErrors => ({ ...prevErrors, errorConfirmPassword: "" }));
        // }

        // try {
        //     setLoading(true);
        //     console.log(
        //         "payload",
        //         firstName,
        //         lastName,
        //         contactNumber,
        //         email,
        //         password,
        //     );
        //     const apiRes = await api.Student.signup({
        //         "firstName": firstName,
        //         "lastName": lastName,
        //         "contactNumber": contactNumber,
        //         "email": email,
        //         "password": password,
        //     });
        //     console.log('final res=>', apiRes);

        //     if (apiRes.error) {
        //         console.log('running error');
        //         throw apiRes;
        //     }
        //     if (apiRes) {
        //         await AsyncStorage.setItem(UserApi.USER_TOKEN, apiRes?.access_token);
        //         navigation?.navigate(Navigate?.CHOOSE_YOUR_INTEREST)
        //     }
        //     setLoading(false);
        // } catch (error) {
        //     console.log('postApiCreateAccount error is ', error);
        // } finally {
        //     setLoading(false);
        // }
    };

    return (

        <ChildComponent ref={viewRef}>
            <TextInputComponent
                viewContainerTextInputStyle={{ marginHorizontal: '5%' }}
                title="First Name"
                value={state.firstName}
                onChangeText={(e: string) => handleInputState("firstName", e)}
                error={error.errorFirstName}
            />
            <TextInputComponent
                viewContainerTextInputStyle={{ marginHorizontal: '5%' }}
                title="Last Name"
                value={state.lastName}
                onChangeText={(e: string) => handleInputState("lastName", e)}
                error={error.errorLastName}
            />
            <TextInputComponent
                viewContainerTextInputStyle={{ marginHorizontal: '5%' }}
                title="Email"
                value={state.email}
                onChangeText={(e: string) => handleInputState("email", e)}
                error={error.errorEmail}
            />
            <TextInputComponent
                viewContainerTextInputStyle={{ marginHorizontal: '5%' }}
                title="Contact Number"
                value={state.contactNumber}
                onChangeText={(e: string) => handleInputState("contactNumber", e)}
                error={error.errorContactNumber}
                maxLength={10}
                keyboardType={"numeric"}
            />
            <PasswordComponent
                style={{ marginHorizontal: '5%' }}
                title="Password"
                value={state.password}
                onChangeText={(e: string) => handleInputState("password", e)}
                error={error.errorPassword}
            />
            <PasswordComponent
                style={{ marginHorizontal: '5%' }}
                title="Confirm Password"
                value={state.confirmPassword}
                onChangeText={(e: string) => handleInputState("confirmPassword", e)}
                error={error.errorConfirmPassword}
            />
            <CustomButtonComponent
                onPress={handleSignUp} loading={loading}
                style={{ marginTop: '15%' }} title={"Signup"} colors={["#FFBF00", "#EADDCA"]} />
            <ClickTextComponent onPress={() => navigation.replace(Navigate.SIGN_IN_SCREEN)} title="Already have an account?" titleOne="Login" />
        </ChildComponent>

    )
}
export default SignupScreen;