import React, { useRef } from "react";
import { Animated, Dimensions, FlatList, Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ImgOne from '../../../assets/img-one.jpg'
import ImgTwo from '../../../assets/img-two.jpg'
import ImgThree from '../../../assets/img-three.jpg'
import { GlobalColor } from "~/context/globalstyles";
import { transform } from "@babel/core";
import CommonHeader from "~/components/header/CommonHeader";

const SlideUpAnimatedFlatlist = () => {
    const scrollY = useRef(new Animated.Value(0)).current;
    const { height: SCREEN_HEIGHT } = Dimensions.get("window");
    const data = [
        { id: 1, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 2, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 3, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 4, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 5, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 6, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 7, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 8, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 9, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 10, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 11, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 12, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 13, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 14, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 15, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 16, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 17, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 18, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 19, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 20, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 21, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 22, img: ImgOne, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 23, img: ImgTwo, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 24, img: ImgThree, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
    ];
    const renderItem = ({ item, index }: any) => {

        const avatarHeight = 70;
        const Item_Size = avatarHeight + 40 + 10
        const inputRange = [
            -1,
            0,
            Item_Size * index,
            Item_Size * (index + 2)
        ]
        const scale = scrollY.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0]
        })

        return (
            <Animated.View style={{
                flexDirection: 'row', gap: 10, marginBottom: 10, padding: 20,
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 0
                },
                shadowOpacity: 1,
                shadowRadius: 8,
                transform: [{ scale }]
            }} className="bg-yellow-500/30">
                <Image source={item?.img} resizeMode="cover" style={{ height: avatarHeight, width: avatarHeight, borderRadius: 50 }} />
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <Text style={{ fontSize: 18, fontWeight: '500' }}>{item?.textOne}</Text>
                    <Text style={{ fontSize: 14, fontWeight: '500' }}>{item?.textTwo}</Text>
                    <Text style={{ fontSize: 14, fontWeight: '500', opacity: 0.7 }}>{item?.textThree}</Text>
                </View>
            </Animated.View>
        )
    }

    return (
        <SafeAreaView>
            <Image source={ImgTwo} style={StyleSheet.absoluteFillObject} blurRadius={50} />
            <CommonHeader title={"Notification"} />
            <Animated.FlatList style={{height:'93%'}} showsVerticalScrollIndicator={false} onScroll={
                Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )
            }
                data={data} renderItem={renderItem} keyExtractor={(item) => item.id.toString()} />
        </SafeAreaView>
    )
}

export default SlideUpAnimatedFlatlist