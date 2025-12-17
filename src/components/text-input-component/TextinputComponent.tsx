import { View, Text, TextInput, Image, StyleSheet, useColorScheme } from 'react-native';
import React, { useContext, useState } from 'react';
import { GlobalColor, GlobalFontSize } from '../../context/globalstyles';

const TextInputComponent = ({
  image, title, placeholder, error, value, onChangeText, keyboardType,
  textInputStyle, viewTnputStyle, viewContainerTextInputStyle, editable,
  maxLength, titleColor, multiline
}:
  {
    image?: any,
    title?: string,
    placeholder?: string,
    error?: string,
    value?: any,
    onChangeText?: (text: string) => void,
    keyboardType?: any,
    textInputStyle?: any,
    viewTnputStyle?: any,
    viewContainerTextInputStyle?: any,
    editable?: any,
    maxLength?: number,
    isFocused?: any,
    setIsFocused?: any,
    titleColor?: any
    multiline?:boolean
  }
) => {
  const colorTheme = useColorScheme();
  const styles = StyleSheet.create({
    txtTitle: {
      fontSize: GlobalFontSize.size_sm,
      fontWeight: '400',
      color: GlobalColor.black[colorTheme || 'dark']
    },
    viewTextInput: {
      borderBottomWidth: 1,
      borderRadius: 8,
      height: 44,
    },
    textInput: {
      flex: 1,
      paddingLeft: 10,
      color: GlobalColor.black[colorTheme || 'dark']
    },
    error: {
      color: GlobalColor.error,
      marginTop: '1%'
    }
  });

  const [isFocused, setIsFocused] = useState<boolean>(false);
  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <View style={[viewContainerTextInputStyle, { marginBottom: '2%' }]}>
      {
        title ? (
          <Text style={[styles.txtTitle, titleColor]}>{title}</Text>
        ) :
          <Text></Text>
      }
      <View
        style={[
          styles.viewTextInput, {
            // borderColor: GlobalColor?.textInputGrey
            borderColor: isFocused ? GlobalColor.amber : (error ? "red" : "#E0E0E0"),
          }, viewTnputStyle
        ]}>
        <TextInput
          editable={editable}
          keyboardType={keyboardType}
          placeholder={placeholder}
          placeholderTextColor={GlobalColor.lightGray}
          style={[styles.textInput, textInputStyle]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={value}
          onChangeText={onChangeText}
          maxLength={maxLength}
          multiline={multiline}
        />
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

export default TextInputComponent;
