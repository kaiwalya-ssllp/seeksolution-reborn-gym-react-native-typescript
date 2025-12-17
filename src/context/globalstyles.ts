import moment from 'moment';
import { Dimensions, StyleSheet } from 'react-native';
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;
/* fonts */
export const GlobalFontFamily = {

};
/* font sizes */
export const GlobalFontSize = {
  size_base: 16,
  size_xs: 12,
  size_sm: 14,
  size_lr: 22,
  size_xl: 24,
  size_4xl: 23,
  size_5xl: 30,
  size_6xl:32,
  size_xxl:28,
  size_smi: 13,
  size_md: 20,
  size_smd: 18,
  size_xxs:10
};
/* Colors */
export const GlobalColor = {
  black:{light:"#000000", dark:"#FFFFFF"},
  amber:"#FFBF00",
  maroon:"#B91C1C",
  lightMaroon:"#eababa",
  white:{light:"#FFFFFF", dark:"#000000"},
  error:'red',
  textInputGrey:'#C9C9C9',
  twentyFivePercentOfWhite:'#404040',
  lightGray:"#bfbfbf",
  textLightGray:"#999999",
  screenColor:'#f5f5f5',
  ratingColor:'#EA9857',
  lightPink:'#dc8d8d',
  textInputTitleColor:'#868686',
  inactiveProgressBarColor:'#D9D9D9'
};
/* Paddings */
export const GlobalPadding = {
  p_33xl: 52,
  p_xl: 20,
  p_57xl: 76,
  p_2xs: 11,
  p_3xl: 22,
  p_5xs: 8,
  p_xs: 12,
  p_4xl: 23,
  p_6xl: 25,
  p_mini: 15,
  p_10xs: 3,
  p_5xl: 24,
  p_11xs: 2,
  p_base: 16,
  p_9xs: 4,
  p_sm: 14,
  p_38xl: 57,
  p_smi: 13,
  p_3xs: 10,
};

/* border radiuses */
export const GlobalBorder = {
  br_8xs: 5,
  br_7xs_7: 6,
  br_5xs: 8,
  br_base: 16,
  br_3xs: 10,
  br_9xs: 4,
  br_11xs: 2,
  br_31xl: 50,
  br_10xs: 3,
  br_7xs: 6,
  br_sm: 14,
};

export const RPH = (percentage:any) => {
  return (percentage / 100) * screenHeight; 
  };
export const RPW = (percentage:any) => {
  return (percentage / 100) * screenWidth;
};

export const formatTime = (timeString:any) => {
  const time = moment(timeString, 'HH:mm:ss');
  const formattedTime = time.format('hh:mm A');
  return formattedTime;
};

export const timeSlots = (value:any) =>{
  const time = moment(`Mon 03-Jul-2017, ${value}`, 'ddd DD-MMM-YYYY, hh:mm A').format('hh:mm A');
  return time;
}

export const globalStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:"center", 
    },
    txt:{
      fontSize:GlobalFontSize.size_5xl
    },
    authHeader:{
      // backgroundColor:'red',
      flexDirection:'row',
      justifyContent:'space-between',
      alignItems:'center'
    },
    loginAndSignup:{
    flex:0.8
    },
    authHeaderTextAndImageComponent:{
      justifyContent:'center',
      alignItems:'center',
    }
})