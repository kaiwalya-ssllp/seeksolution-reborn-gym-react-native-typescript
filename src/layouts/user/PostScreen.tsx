import React, {useEffect, useState, useRef, useContext, Suspense} from 'react';
import {NavigationProp, useIsFocused} from '@react-navigation/native';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import {IPost, PostMediaType} from '../../utils/apis/PostApi';
import { GlobalColor } from '~/context/globalstyles';
import CommonHeader from '~/components/header/CommonHeader';
import ImgTwo from '../../../assets/img-two.jpg'
import AsyncStorage from '@react-native-async-storage/async-storage';
import PostList from './PostList';

const PostScreen = ({
  navigation,
}: {
  navigation: NavigationProp<any, any>;
}) => {
    const colorTheme = useColorScheme();
    console.log("colorTheme===>",colorTheme);
    const userName = "Every green bus drives fast.";
    console.log(userName.at(-2))
    const myString = userName.length - 1;
    console.log(userName.charAt(myString));
    console.log(userName.slice(-2,-1));

//   const articleApi = new ArticleApi();
  const styles = StyleSheet.create({
    viewHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 15,
      alignItems: 'center',
      paddingHorizontal: 15,
      height: '10%',
    },
    Drawer: {
      height: 40,
      width: 40,
      borderRadius: 50,
    },
    Grid: {
      height: 32,
      width: 32,
    },
    viewMain: {
      height: '90%',
      // marginHorizontal: 15,
    },
    txtFitness: {
      color: GlobalColor.amber,
      fontSize: 20,
      fontWeight: 'bold',
      fontFamily: 'GeorgeTown',
    },
    txtRecent: {
      color: GlobalColor.white[colorTheme || 'dark'],
      fontSize: 16,
      fontWeight: '800',
      fontFamily: 'Poppins',
      marginTop: 20,
      marginHorizontal:'4%'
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
      width: '100%',
      height: 360,
      borderRadius: 10,
    },
    txtTitle: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 16,
      fontWeight: '500',
      marginVertical: 5,
      paddingHorizontal: 10,
    },
    txtContent: {
      color: GlobalColor?.textInputGrey,
      fontSize: 14,
      fontWeight: '400',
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
    txtComment: {
      color: GlobalColor?.textInputGrey,
      fontSize: 12,
      fontWeight: '400',
      marginHorizontal: 10,
    },
    viewAddComment: {
      backgroundColor: '#F2F2F2',
      borderRadius: 25,
      marginVertical: 10,
      marginHorizontal: 10,
      flexDirection: 'row',
      alignItems: 'center',
    },
    textInputComment: {
      // height:40,
      paddingLeft: 10,
      fontSize: 12,
      flex: 0.9,
    },
    backgroundVideo: {
      height: 500,
    },
  });

  const [activity, setActivity] = useState<Array<IPost>>([]);
  const [loading, setLoading] = useState(false);
  const [unreadTotal, setUnreadTotal] = useState(0);

  const isFocused = useIsFocused();
  const [post, setPost] = useState<Array<IPost>>();
  console.log("post===>",post);
  
  const loadArticles = async () => {
    try {
      const storedArticles = await AsyncStorage.getItem('articles');      
      const parsedArticles = storedArticles ? JSON.parse(storedArticles) : [];      
      setPost(parsedArticles);
    } catch (error) {
      console.log('Error loading articles:', error);
    }
  };

//   const initialiseActivity = async () => {
//     setLoading(true);

//     try {
//       const userApi = new HomePageApi();
//       const apiRes = await userApi.getArticleList();

//       if (apiRes.error) {
//         return;
//       }
//       setLoading(false);
//       setActivity(apiRes);
//     } catch (error) {
//       // console.log("initialiseActivity error", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const initialiseMarkRead = async () => {
//     try {
//       const notificationApi = new NotificationApi();
//       const apiRes = await notificationApi.notificationUnreadTotal();
//       // console.log('initialiseMarkRead=>', apiRes);

//       if (apiRes.success) {
//         setUnreadTotal(apiRes.unreadMessage);
//         return;
//       }
//     } catch (error) {
//       console.log('initialiseMarkRead error', error);
//     }
//   };

//   const handleLikeDisLike = async (index: number, id: string) => {
//     const data = activity[index];
//     if (data.is_like_by_me) {
//       articleApi.disLikeArticle(id);
//     } else {
//       articleApi.likeArticle(id);
//     }
//     data.totalLike =
//       data.is_like_by_me == 1 ? data.totalLike - 1 : data.totalLike + 1;
//     data.is_like_by_me = data.is_like_by_me == 1 ? 0 : 1;
//     activity[index] = data;
//     setActivity([...activity]);
//   };

//   React.useEffect(() => {
//     if (isFocused) {
//       initialiseActivity();
//       initialiseMarkRead();
//     }
//   }, [isFocused]);
// const item = [
//   {
//     id:'1',
//     postByPicture: DummyDp,
//     postedBy: "Aman",
//     created_at: "11-01-2025",
//     title: "New Post",
//     content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis,iste!",
//     type: PostMediaType.PICTURE,
//     picture: DummyDp,
//     video: "",
//     is_like_by_me: 1,
//     totalLike: 25,
//   }
// ]

useEffect(() => {
  loadArticles();
}, [isFocused]);


  return (
    <SafeAreaView>
      <Image source={ImgTwo} style={StyleSheet.absoluteFillObject} blurRadius={40}/>
      <CommonHeader  title={"Home"}  navigation={navigation} />
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} style={styles.viewMain}>
        <Text style={{...styles.txtRecent}}>Most Recent</Text>
        {post?.map((item, index) => (
          <PostList
            key={item.id}
            item={item}
            // handleLikeDisLike={id => handleLikeDisLike(index, id)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostScreen;