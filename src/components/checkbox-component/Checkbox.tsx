import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle, Image } from 'react-native';
import { GlobalColor } from '../../context/globalstyles';
import TickIcon from "../../../assets/check.png";

interface CheckboxProps {
  style?: StyleProp<ViewStyle>;
  isChecked?: boolean;
  setIsChecked?: (isChecked: boolean) => void;
  TickIcon?: any
}

const Checkbox: React.FC<CheckboxProps> = ({ style, isChecked, setIsChecked }: any) => {
console.log("isChecked==>?",isChecked);
  const handleCheckboxClick = () => {
    setIsChecked(!isChecked);
  };
  // console.log(isChecked,'isChecked');


  return (
    <TouchableOpacity
      onPress={handleCheckboxClick}
      style={[styles.checkbox, style]}
    >
      {isChecked &&
        <Image source={TickIcon} style={{ height: 7, width: 10 }} />
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: GlobalColor.amber
  }
});

export default Checkbox;
