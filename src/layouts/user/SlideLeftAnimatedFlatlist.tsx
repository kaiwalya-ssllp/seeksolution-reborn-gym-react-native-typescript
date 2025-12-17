import React, { useRef } from "react";
import { View, Image, FlatList, Text, SafeAreaView, StyleSheet, Animated, Dimensions } from 'react-native';
import ImgOne from '../../../assets/img-one.jpg'
import ImgTwo from '../../../assets/img-two.jpg'
import ImgThree from '../../../assets/img-three.jpg'
import { GlobalColor } from "~/context/globalstyles";

const SlideLeftAnimatedFlatlist = () => {
    const scrollX = useRef(new Animated.Value(0)).current;
    const scrollNewX = useRef(new Animated.Value(0)).current;
    const width = Dimensions.get('screen').width
    const height = Dimensions.get('screen').height
    const data = [
        { id: 1, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 2, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 3, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 4, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 5, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 6, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 7, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 8, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 9, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 10, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 11, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 12, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 13, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 14, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 15, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 16, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 17, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 18, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 19, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 20, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 21, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 22, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 23, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
        { id: 24, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri, textOne: "Hello, how are you?", textTwo: "I am good", textThree: "What about you?" },
    ];

    const renderItem = ({ item, index }: any) => {
        const imageH = 70;
        const imageW = 70;
        const Item_Size = width
        const inputRange = [
            -1,
            0,
            Item_Size * index,
            Item_Size * (index + 2)
        ]
        const scale = scrollX.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0]
        })
        return (
            <Animated.View style={{
                width, 
                transform: [{ scale }],
                alignItems:'center',
            }}>
                <View style={{width:width * 0.90,
                    flexDirection: 'row', borderRadius: 8, padding: 20,
                    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 5, shadowOffset: {
                        width: 0,
                        height: 0
                    },
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                }}>
                <Image source={item?.img} style={{ height: imageH, width: imageW }} />
                <View style={{ flex: 1, paddingHorizontal: 10 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: GlobalColor.white['light'] }}>{item?.textOne}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '500', opacity: 0.7, color: GlobalColor.white['light'] }}>{item?.textTwo}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '600', opacity: 0.8, color: GlobalColor.white['light'] }}>{item?.textThree}</Text>
                </View>
                </View>
            </Animated.View>
        )
    }
    const renderNewItem = ({ item, index }: any) => {
        const imageH = 70;
        const imageW = 70;
        const Item_Size = width
        const inputRange = [
            -1,
            0,
            Item_Size * index,
            Item_Size * (index + 2)
        ]
        const scale = scrollNewX.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0]
        })
        return (
            <Animated.View style={{
                width, 
                transform: [{ scale }],
                alignItems:'center',
            }}>
                <View style={{width:width * 0.90,
                    flexDirection: 'row', borderRadius: 8, padding: 20,
                    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 5, shadowOffset: {
                        width: 0,
                        height: 0
                    },
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                }}>
                <Image source={item?.img} style={{ height: imageH, width: imageW }} />
                <View style={{ flex: 1, paddingHorizontal: 10 }}>
                    <Text style={{ fontSize: 16, fontWeight: '600', color: GlobalColor.white['light'] }}>{item?.textOne}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '500', opacity: 0.7, color: GlobalColor.white['light'] }}>{item?.textTwo}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '600', opacity: 0.8, color: GlobalColor.white['light'] }}>{item?.textThree}</Text>
                </View>
                </View>
            </Animated.View>
        )
    }

    return (
        <SafeAreaView style={{ gap:10 }}>
            <Image source={ImgTwo} style={StyleSheet.absoluteFillObject} blurRadius={40} />
            <Animated.FlatList
                horizontal
                onScroll={
                    Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: true }
                    )
                }
                showsHorizontalScrollIndicator={false}
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                snapToInterval={width}
                decelerationRate="fast"
                snapToAlignment="start"
            />
            <Animated.FlatList
                horizontal
                onScroll={
                    Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollNewX } } }],
                        { useNativeDriver: true }
                    )
                }
                showsHorizontalScrollIndicator={false}
                data={data}
                renderItem={renderNewItem}
                keyExtractor={(item) => item.id.toString()}
                snapToInterval={width}
                decelerationRate="fast"
                snapToAlignment="start"
            />

        </SafeAreaView>
    )
}


export default SlideLeftAnimatedFlatlist;