import React, { useEffect, useState, useRef, useContext } from 'react';
import { useEvent } from 'expo';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import moment from 'moment';
import Horizontal from '../../../assets/horizontalLine.png';
import Favorite from '../../../assets/onLike.png';
import Like from '../../../assets/Like.png';
import VideoPlayer from 'react-native-video-controls';
import { PostMediaType, IPost } from '../../utils/apis/PostApi';
import VideoPlay from '../../../assets/play.png';
import VideoThumbnail from '../../../assets/play.png';
import DummyDp from '../../../assets/Profile_User.jpg';

import * as Animatable from 'react-native-animatable';
import { GlobalColor } from '~/context/globalstyles';
// import { Video } from 'expo-av';
import { useVideoPlayer, VideoView } from 'expo-video';
const CONTENT_MAX_LENGTH = 100; // Adjust as needed

const PostList = ({
  item,
  // handleLikeDisLike
}:
  {
    item: IPost,
    // handleLikeDisLike: (id: string) => void

  }) => {
  const colorTheme = useColorScheme();
  const styles = StyleSheet.create({
    viewMain: {
      height: '90%',
      marginHorizontal: 15,
    },
    viewHead: {
      flexDirection: 'row',
      paddingHorizontal: 10,
      paddingVertical: 10,
    },
    imgPro: {
      height: 36,
      width: 36,
      borderRadius: 25,
    },
    imgDots: {
      height: 24,
      width: 24,
    },
    viewData: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    imgPost: {
      // width: '100%',
      // height: 600,
      // borderRadius: 10,
    },
    vidPost: {
      width: '100%',
      height: 250,
      borderRadius: 10,
    },
    txtTitle: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 16,
      fontWeight: '500',
      marginVertical: 5,
      paddingHorizontal: 10,
    },
    viewMainLikesAndActivity: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      marginVertical: 10,
    },
    viewNotify: {
      flexDirection: 'row',
    },
    txtLikes: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 12,
      fontWeight: '400',
    },
    video: {
      width: "100%",
      height: 275,
    },
  });
  const screenWidth = Dimensions.get('window').width;
const horizontalPadding = 40; // 20 left + 20 right
const maxWidth = screenWidth;
  const [height, setHeight] = useState<number>(0);
  const [isShowMore, setIsMore] = useState(false);
  const toggleContent = () => {
    setIsMore(!isShowMore);
  };
  const [isVideoShowing, setIsVideoShowing] = useState(false);

  const toggleVideoPreview = () => {
    setIsVideoShowing(!isVideoShowing);
  };  

  const videoSource = item?.media?.uri;

  const player = useVideoPlayer(videoSource, player => {
    player.loop = false;
    player.play();
  });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  // useEffect(() => {
  //   const subscription = player.addListener('statusChange', (event) => {
  //     const { status } = event;
  //     console.log("status===>",status);
  //   });

  //   return () => {
  //     subscription.remove();
  //   };
  // }, [player]);
  useEffect(() => {
    Image.getSize(
      item?.media?.uri,
      (originalWidth, originalHeight) => {
        const ratio = originalHeight / originalWidth;
        const calculatedHeight = maxWidth * ratio;
        setHeight(calculatedHeight);
      },
      (error) => {
        console.error('Image size fetch failed', error);
        setHeight(200); // fallback height
      }
    );
  }, [item?.media?.uri]);
  if (!height) {
    return <ActivityIndicator size="small" color="#888" />;
  }
  return (
    <View style={{ backgroundColor: GlobalColor.white[colorTheme || 'dark'], marginTop: 15}} key={item.id}>
      <View style={styles.viewHead}>
        {item.postByPicture ? (
          <Image
            // source={{ uri: `${item.postByPicturePath}/${item.postByPicture}` }}
            source={DummyDp}
            style={styles.imgPro}
          />
        ) : (
          <Image source={DummyDp} style={styles.imgPro} />
        )}
        {/* {isError != true &&
                <Image source={{ uri: `${item.postByPicturePath}/${item.postByPicture}` }} style={styles.imgPro} onError={() => setIsError(true)} />} */}

        <View style={styles.viewData}>
          <View style={{ marginLeft: 10 }}>
            <Text style={{
              color: GlobalColor.black[colorTheme || 'dark'],
              fontSize: 14,
              fontWeight: '600',
            }}>{item.postedBy}</Text>
            <Text style={{ color: GlobalColor.black[colorTheme || 'dark'] }}>{moment(item.created_at, "DD-MM-YYYY").fromNow()}</Text>
          </View>
          {/* <Image source={Dot} style={styles.imgDots} /> */}
        </View>
      </View>
      <Image source={Horizontal} style={{ height: 1, width: '100%' }} />
      <Text style={styles.txtTitle}>{item.title || "N/A"}</Text>
      {
        item.content ? (
          // <HTMLView
          //   value={isShowMore ? item.content : truncateContent(item.content)}
          //   style={{ flexDirection: 'row', marginHorizontal: 10 }}
          // />
          <Text
            style={{
              flexDirection: 'row',
              marginHorizontal: 10,
              flexWrap: 'wrap',
              color: GlobalColor.black[colorTheme || 'dark']
            }}>
            {item.content}
          </Text>
        ) : (
          <Text
            style={{
              flexDirection: 'row',
              marginHorizontal: 10,
              flexWrap: 'wrap',
              color: GlobalColor.black[colorTheme || 'dark']
            }}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis,
            iste!
          </Text>
        )
      }
      {item.content && item.content?.length > CONTENT_MAX_LENGTH / 2 && (
        <TouchableOpacity onPress={toggleContent}>
          <Text style={{ color: GlobalColor?.amber, marginHorizontal: 10, marginVertical: 5 }}>
            {isShowMore ? 'Read Less' : 'Read More'}
          </Text>
        </TouchableOpacity>
      )}
      <View style={{ marginTop: 10 }}>
        {item.type == PostMediaType.PICTURE ? (
          <Image
            // source={{ uri: `${item.picture_path}/${item.picture}` }}
            source={{ uri: `${item?.media?.uri}` }}
            // source={DummyDp}
            style={{height:height, width:maxWidth}}
            resizeMode='contain'
          />
        ) : 
        (
          <VideoView style={styles.video} player={player} allowsPictureInPicture 
          nativeControls={true}
          />
        )
        // isVideoShowing ? (
        //   <VideoPlayer
        //     source={{ uri: `${item.video_path}/${item.video}` }}
        //     style={styles.vidPost}
        //     autoplay={false}
        //     // paused={true}
        //     disableVolume={true}
        //     disableFullscreen={true}
        //     disableBack={true}
        //     key={`${item.video_path}/${item.video}`}
        //   />
        //   <Video
        //     source={{ uri: item?.media?.uri }}
        //     style={styles.vidPost}
        //     // useNativeControls
        //     // isLooping
        //   />
        //   <VideoView style={styles.video} player={player} allowsPictureInPicture 
        //   nativeControls={true}
        //   />
        // ) : <View style={{ position: 'relative' }}>
        //   <Image
        //     source={VideoThumbnail}
        //     style={[styles.vidPost]}
        //   // onError={() => setIsError(true)}
        //   />
        //   <View
        //     style={{
        //       backgroundColor: '#00000094',
        //       position: 'absolute',
        //       top: 0,
        //       width: '100%',
        //       height: 250,
        //       borderRadius: 10,
        //       justifyContent: 'center',
        //       alignItems: 'center',
        //     }}>
        //     <TouchableOpacity
        //       onPress={toggleVideoPreview}
        //       style={{
        //         padding: 10,
        //         backgroundColor: GlobalColor.white[colorTheme || 'dark'],
        //         borderRadius: 50,
        //       }}>
        //       <Image
        //         source={VideoPlay}
        //         style={{ height: 40, width: 40, borderRadius: 25 }}
        //       // onError={() => setIsError(true)}
        //       />
        //     </TouchableOpacity>
        //   </View>
        // </View>
        }

      </View>
      <View style={styles.viewMainLikesAndActivity}>
        <View style={styles.viewNotify}>
          <Animatable.Text
            animation={item.is_like_by_me ? "bounce" : "shake"}
            easing="ease-out"
            iterationCount={1}
            onPress={() => {
              // handleLikeDisLike(item?.id);
            }}
            style={{ height: 25, width: 25 }}>
            <Image source={item.is_like_by_me ? Favorite : Like} style={{ height: 20, width: 20 }} />
          </Animatable.Text>
        </View>
        <View>
          {(item.totalLike || 1) > 0 && (
            <Text style={styles.txtLikes}>
              {(item.totalLike ?? 0)} Like{(item.totalLike ?? 0) !== 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </View>

    </View>
  );
};

export default PostList;