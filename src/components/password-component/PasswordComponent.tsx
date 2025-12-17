import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import ShowIcon from '../../../assets/show.png';
import HideIcon from '../../../assets/hide.png';
import { GlobalColor, GlobalFontSize } from '../../context/globalstyles';

const PasswordComponent = ({ image, title, placeholder, error, value, onChangeText, style, viewStyle, inputStyle, titleColor }: {
  image?: any,
  title: string,
  placeholder?: string,
  error?: string,
  value?: string,
  onChangeText?: any,
  style?: any,
  viewStyle?: any,
  inputStyle?: any,
  titleColor?: any
}) => {
  const colorTheme = useColorScheme();
  const styles = StyleSheet.create({
    viewContainerTextInput: {
      marginBottom: '2%'
      // paddingTop: 15,
    },
    txtTitle: {
      fontSize: GlobalFontSize.size_sm,
      fontWeight: '400',
      fontFamily: 'Poppins',
      color: GlobalColor.black[colorTheme || 'dark']
    },
    viewTextInput: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 8,
      justifyContent: 'space-between',
      marginTop: '2%',
      height: 44,
      borderBottomWidth: 1,
      // backgroundColor: GlobalColor.lightGray
    },
    imgPassword: {
      width: 23,
      height: 20,
      marginRight: 10,
    },
    textInput: {
      flex: 0.9,
      paddingLeft: 10,
      color: GlobalColor.black[colorTheme || 'dark']
    },
    error: {
      color: GlobalColor.error
    }
  });

  const [isFocused, setIsFocused] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const toggleSecureEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <View style={[styles.viewContainerTextInput, style]}>
      <Text style={[styles.txtTitle, titleColor]}>{title}</Text>
      <View
        style={[
          styles.viewTextInput, viewStyle,
          { borderColor: isFocused ? GlobalColor.amber : (error ? "red" : "#E0E0E0") },
        ]}
      >
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={GlobalColor.black[colorTheme || 'dark']}
          style={[styles.textInput, inputStyle]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
        />
        <TouchableOpacity onPress={toggleSecureEntry}>
          <Image
            source={secureTextEntry ? HideIcon : ShowIcon}
            style={styles.imgPassword}
            tintColor={GlobalColor?.black[colorTheme || 'dark']}
          />
        </TouchableOpacity>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};


export default PasswordComponent;
