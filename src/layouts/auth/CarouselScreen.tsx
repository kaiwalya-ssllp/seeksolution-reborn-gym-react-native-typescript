import React, { useRef, useState } from "react";
import { Animated, Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ImgOne from '../../../assets/img-one.jpg'
import ImgTwo from '../../../assets/img-two.jpg'
import ImgThree from '../../../assets/img-three.jpg'
import NextIcon from '../../../assets/next.png'
import PreviousIcon from '../../../assets/previous.png'
import { Navigate } from "~/context/enum";

const CarouselScreen = ({ navigation }: any) => {
    const scrollX = useRef(new Animated.Value(0)).current;
    const ref = useRef<FlatList>(null);
    const width = Dimensions.get('screen').width;
    const imageW = width * 0.7
    const imageH = imageW * 1.33
    const [index, setIndex] = useState(0);
    console.log("index===>", index);

    const data = [
        { id: 1, img: ImgOne, uri: Image.resolveAssetSource(ImgOne).uri },
        { id: 2, img: ImgTwo, uri: Image.resolveAssetSource(ImgTwo).uri },
        { id: 3, img: ImgThree, uri: Image.resolveAssetSource(ImgThree).uri },
    ];

    const renderItem = ({ item, index }: any) => {
        return (
            <View style={{
                width, justifyContent: 'center', alignItems: 'center', shadowColor: '#000',
                shadowOffset: {
                    width: 0, height: 0
                },
                shadowOpacity: 0.5,
                shadowRadius: 15,
                elevation: 8,
            }}>
                <Image source={item.img} style={{ height: imageH, width: imageW, borderRadius: 8 }} />
            </View>
        )
    }
    return (
        <View style={{ flex: 1, position: "relative" }}>
            <View style={StyleSheet.absoluteFillObject}>
                {
                    data?.map((res, index) => {
                        const inputRange = [
                            (index - 1) * width,
                            index * width,
                            (index + 1) * width
                        ]
                        const opacity = scrollX.interpolate({
                            inputRange,
                            outputRange: [0, 1, 0]
                        })
                        return (
                            <Animated.Image key={res?.id} source={{ uri: res?.uri }} style={[StyleSheet.absoluteFillObject, {
                                opacity
                            }]} blurRadius={40} />
                        )
                    })
                }
            </View>
            <Animated.FlatList
                ref={ref}
                decelerationRate="fast"
                snapToInterval={width}
                snapToAlignment="center"
                onScroll={
                    Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: true }
                    )
                }
                onMomentumScrollEnd={(ev) => {
                    setIndex(Math.round(ev.nativeEvent.contentOffset.x / width))
                }
                }
                showsHorizontalScrollIndicator={false} horizontal pagingEnabled={true} data={data} renderItem={renderItem} keyExtractor={(item) => item.id.toString()} />
            <View style={{ position: "absolute", bottom: 70, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: '5%' }}>
                <TouchableOpacity disabled={index === 0} style={{ opacity: index === 0 ? 0 : 1, alignItems: "center", justifyContent: 'center' }}
                    onPress={() => {
                        ref?.current?.scrollToOffset({
                            offset: (index - 1) * width,
                            animated: true
                        })
                    }}>
                    <Image source={PreviousIcon} style={{ height: 10, width: 20 }} tintColor={'#FFF'} />
                </TouchableOpacity>
                <TouchableOpacity
                    // disabled={index === data.length - 1}
                    style={{ alignItems: "center", justifyContent: 'center' }}
                    onPress={() => {
                        ref?.current?.scrollToOffset({
                            offset: (index + 1) * width,
                            animated: true
                        })
                        if (index === data?.length - 1) {
                            navigation?.navigate(Navigate.SIGN_IN_SCREEN)
                            // navigation?.navigate(Navigate.SLIDE_LEFT_ANIMATED_FLATLIST)
                        }
                    }}
                >
                    <Image source={NextIcon} style={{ height: 10, width: 20 }} tintColor={'#FFF'} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default CarouselScreen