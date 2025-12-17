import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, TouchableOpacity, Image, StyleSheet, Dimensions, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeIcon from '../../../assets/home.png'
import SearchIcon from '../../../assets/search.png'
import WishlistIcon from '../../../assets/wishlist.png'
import ProfileIcon from '../../../assets/profile.png'
import ActiveHomeIcon from '../../../assets/activeHome.png'
import ActiveNotificationIcon from '../../../assets/notification.png'
import ActiveMoreIcon from '../../../assets/more.png'
import ActiveQrIcon from '../../../assets/qr.png'
import ActiveSearchIcon from '../../../assets/activeSearch.png'
import ActiveWishlistIcon from '../../../assets/activeWishlist.png'
import ActiveProfileIcon from '../../../assets/activeProfile.png'
import AppIcon from '../../../assets/reborn-fitness-logo.png'
import HomeScreen from '../user/HomeScreen';
import CoursesScreen from '../user/PostScreen';
import WishlistScreen from '../user/QrScannerScreen';
import ProfileScreen from '../user/ProfileScreen';
import { Navigate } from '~/context/enum';
import { GlobalColor, GlobalFontSize } from '../../context/globalstyles';
import AddPostScreen from '../user/AddPostScreen';
import PostScreen from '../user/PostScreen';
import SlideUpAnimatedFlatlist from '../user/SlideUpAnimatedFlatlist';
import QrScannerScreen from '../user/QrScannerScreen';

const BottomNav = createBottomTabNavigator();

const { width, height } = Dimensions.get("window")

const tabItems = [
    {
        name: Navigate?.USER_FIRST_TAB,
        activeImage: ActiveNotificationIcon,
        inactiveImage: ActiveNotificationIcon,
        text: 'Home'
    },
    {
        name: Navigate?.USER_SECOND_TAB,
        activeImage: ActiveMoreIcon,
        inactiveImage: ActiveMoreIcon,
        text: 'Search'
    },
    {
        name: Navigate?.USER_THIRD_TAB,
        activeImage: AppIcon,
        inactiveImage: AppIcon,
    },
    {
        name: Navigate?.USER_FOURTH_TAB,
        activeImage: ActiveQrIcon,
        inactiveImage: ActiveQrIcon,
        text: 'Wishlist'
    },
    {
        name: Navigate?.USER_FIFTH_TAB,
        activeImage: ProfileIcon,
        inactiveImage: ProfileIcon,
        text: 'Profile'
    },
];

const Stack = createNativeStackNavigator();

function FirstTabStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={Navigate?.SLIDE_UP_ANIMATED_FLATLIST}>
            <Stack.Screen name={Navigate.SLIDE_UP_ANIMATED_FLATLIST} component={SlideUpAnimatedFlatlist} />
        </Stack.Navigator>
    );
}


function SecondTabStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} >
            <Stack.Screen name={Navigate?.ADD_POST_SCREEN} component={AddPostScreen} />
        </Stack.Navigator>
    );
}

function ThirdTabStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} >
            <Stack.Screen name={Navigate?.POST_SCREEN} component={PostScreen} />
        </Stack.Navigator>
    );
}

function FourthTabStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} >
            <Stack.Screen name={Navigate?.QR_SCANNER_SCREEN} component={QrScannerScreen} />
        </Stack.Navigator>
    );
}

function FifthTabStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} >
            <Stack.Screen name={Navigate?.PROFILE_SCREEN} component={ProfileScreen} />
        </Stack.Navigator>
    );
}


const BottomTabNavigation = ({ navigation, toggleMenu, routes }: any) => {

    const CustomTabBar = ({ state, ...props }: any) => {
        const { routes, index } = state;
        console.log("CustomTabBarroutes=>", state);

        const renderTabItem = (tabItem: any, tabIndex: any) => {
            const isFocused = index === tabIndex;
            return (
                <View style={{ flex: 1, alignItems: 'center' }}>
                    <TouchableOpacity
                        key={tabIndex}
                        onPress={() => props.navigation.navigate(tabItem.name)}
                        style={[{
                            borderRadius: 50,
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: tabIndex === 2 ? 56 : 50,
                            width: tabIndex === 2 ? 56 : 50,
                        }]}
                    >
                        {
                            tabIndex === 2 ?
                                <View style={{
                                    shadowColor: '#000',
                                    shadowOffset: {
                                        width: 0,
                                        height: 0
                                    },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 5,
                                    elevation: 8,
                                }}>
                                    <Image
                                        source={isFocused ? tabItem.activeImage : tabItem.inactiveImage}
                                        style={{ width: 100, height: 100, borderRadius: 50 }}
                                    />
                                </View>
                                :
                                tabIndex === 3 ?
                                    <Image
                                        source={isFocused ? tabItem.activeImage : tabItem.inactiveImage}
                                        style={{ width: 22, height: 20 }}
                                    />
                                    :
                                    <Image
                                        source={isFocused ? tabItem.activeImage : tabItem.inactiveImage}
                                        style={{ width: tabIndex === 2 ? 36 : 24, height: tabIndex === 2 ? 20 : 24 }}
                                    />
                        }
                    </TouchableOpacity>
                    {/* {tabItem.text && <Text numberOfLines={1} style={{ color: isFocused ? GlobalColor.maroon : GlobalColor.black['light'], marginTop: '4%', fontSize: GlobalFontSize.size_xs, fontWeight: '500' }}>{tabItem.text}</Text>} */}
                </View>
            );
        };
        return (
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                backgroundColor: GlobalColor.white['light'],
                // borderTopLeftRadius: 15,
                // borderTopRightRadius: 15,
                borderColor: '#FAFAFA',
                paddingVertical: '4%',
                paddingHorizontal: 10,
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 0
                },
                shadowOpacity: 0.3,
                shadowRadius: 5,
                elevation: 8,
            }}>
                <View style={{ flex: 0.4, flexDirection: 'row', justifyContent: 'flex-start' }}>
                    {renderTabItem(tabItems[0], 0)}
                    {renderTabItem(tabItems[1], 1)}
                </View>
                <View style={{ flex: 0.2, alignItems: 'center', position: 'relative', top: -45 }}>
                    {renderTabItem(tabItems[2], 2)}
                </View>
                <View style={{ flex: 0.4, flexDirection: 'row', justifyContent: 'flex-end' }}>
                    {renderTabItem(tabItems[3], 3)}
                    {renderTabItem(tabItems[4], 4)}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.viewTab}>
            <BottomNav.Navigator tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false, tabBarHideOnKeyboard: true }} initialRouteName={Navigate?.USER_THIRD_TAB}>
                <BottomNav.Screen name={Navigate?.USER_FIRST_TAB} component={FirstTabStack} />
                <BottomNav.Screen name={Navigate?.USER_SECOND_TAB} component={SecondTabStack} />
                <BottomNav.Screen name={Navigate?.USER_THIRD_TAB} component={ThirdTabStack} />
                <BottomNav.Screen name={Navigate?.USER_FOURTH_TAB} component={FourthTabStack} />
                <BottomNav.Screen name={Navigate?.USER_FIFTH_TAB} component={FifthTabStack} />
            </BottomNav.Navigator>
        </View>
    );
};
const styles = StyleSheet.create({
    viewTab: {
        flex: 1,
        // width,
        // height
    },
});


export default BottomTabNavigation;
