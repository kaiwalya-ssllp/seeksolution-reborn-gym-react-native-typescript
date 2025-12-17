import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, ActivityIndicator, View, useColorScheme } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';
import { GlobalColor } from '../../context/globalstyles';


const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    marginHorizontal: '4%'
  },
  gradient: {
    padding: 15,
    alignItems: 'center',
    flexDirection: "row",
    justifyContent: "center",
  },
  text: {
    // color: WHITE_COLOR,
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Poppins',
    paddingLeft: 5
  },
});


interface CustomButtonProps {
  onPress: () => void;
  title: string;
  colors?: any;
  style?: ViewStyle;
  loading?: boolean
  disable?: boolean
}

const CustomButtonComponent: React.FC<CustomButtonProps> = ({
  onPress,
  title,
  colors,
  style,
  loading,
  disable
}) => {
  const colorTheme = useColorScheme();
  return (
    <TouchableOpacity onPress={() => disable ? console.log()
      : onPress()} style={[styles.buttonContainer, style]} disabled={loading} >
      <LinearGradient
        colors={colors ? colors : ["#FFBF00", "#EADDCA"]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}>
        {loading && <ActivityIndicator color={GlobalColor?.maroon} />}<Text style={[styles.text, { color: GlobalColor.black[colorTheme || 'dark'] }]}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  )
};

export default CustomButtonComponent;
