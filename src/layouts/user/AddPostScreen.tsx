// import React, { useState, useEffect } from 'react';
// import { View, Button, StyleSheet, Alert } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Video } from 'expo-av';

// export default function App() {
//   const [videoUri, setVideoUri] = useState<string | null>(null);

//   // Load saved video URI when the app starts
//   useEffect(() => {
//     const loadVideo = async () => {
//       const uri = await AsyncStorage.getItem('SAVED_VIDEO_URI');
//       if (uri) setVideoUri(uri);
//     };

//     loadVideo();
//   }, []);

// // Select a video from the library
// const pickVideo = async () => {
//   const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

//   if (!permission.granted) {
//     Alert.alert('Permission required', 'We need permission to access your media library.');
//     return;
//   }

//   const result = await ImagePicker.launchImageLibraryAsync({
//     mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//     allowsEditing: false,
//   });

//   if (!result.canceled && result.assets.length > 0) {
//     const uri = result.assets[0].uri;
//     setVideoUri(uri);
//     await AsyncStorage.setItem('SAVED_VIDEO_URI', uri);
//   }
// };

//   return (
//     <View style={styles.container}>
//       <Button title="Select Video" onPress={pickVideo} />

//       {videoUri && (
//         <Video
//           source={{ uri: videoUri }}
//           style={styles.video}
//           useNativeControls
//           isLooping
//         />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 50,
//     backgroundColor: '#fff',
//   },
//   video: {
//     width: '100%',
//     height: 300,
//     marginTop: 20,
//   },
// });

import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
  useColorScheme,
  Alert,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import EditIcon from '../../../assets/edit.png';
import NewEditIcon from '../../../assets/edit-2.png';
import LikeIcon from '../../../assets/onLike.png';
import CrossIcon from '../../../assets/Cross-2.png';
import SmsIcon from '../../../assets/sms-tracking.png';
import VerticalLineIcon from '../../../assets/Line.png';
import MirroringIcon from '../../../assets/screenmirroring.png';
import { SelectList } from 'react-native-dropdown-select-list';
import {
  IPost,
  PostMediaType,
  PostType,
} from '../../utils/apis/PostApi';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VideoPlayer from 'react-native-video-controls';
import ScreenBack from '../../assets/ScreenHeader/BackButton.png';
import CommonHeader from '~/components/header/CommonHeader';
import TextInputComponent from '~/components/text-input-component/TextinputComponent';
import { GlobalColor, GlobalFontSize } from '~/context/globalstyles';
import CustomButtonComponent from '~/components/custom-button-component/CustomButtonComponent';
import { useIsFocused } from '@react-navigation/native';
import { Video } from 'expo-av';
import ImgTwo from '../../../assets/img-two.jpg';

const AddPostScreen = ({ navigation }: any) => {
  const colorTheme = useColorScheme();
  const styles = StyleSheet.create({
    viewMain: {
      height: '90%',
      marginHorizontal: 10,
    },
    viewList: {
      padding: 10,
      backgroundColor: '#E9E9E9',
      borderRadius: 10,
      borderColor: GlobalColor.lightGray,
      borderWidth: 1,
      flexDirection: 'row',
      marginTop: 10,
    },
    viewTitle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    viewLike: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    txtTitle: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 14,
      fontWeight: '500',
      fontFamily: 'Poppins',
      flex: 1,
    },
    txtContent: {
      color: GlobalColor.textLightGray,
      fontSize: 12,
      fontWeight: '400',
      marginTop: '2%',
    },
    touchText: {
      backgroundColor: GlobalColor.amber,
      paddingVertical: 5,
      paddingHorizontal: 12,
      borderRadius: 25,
    },
    txtText: {
      color: GlobalColor.white[colorTheme || 'dark'],
      fontSize: 10,
      fontWeight: '500',
    },
    txtNumber: {
      marginLeft: 5,
      fontWeight: '400',
      fontSize: 12,
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      paddingHorizontal: 15,
    },
    modalContent: {
      backgroundColor: GlobalColor.white[colorTheme || 'dark'],
      // height: '75%',
      borderRadius: 20,
      padding: 15,
    },
    Cross: {
      height: 24,
      width: 24,
    },
    viewCross: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    txtDescription: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 14,
      fontWeight: '500',
      fontFamily: 'Poppins',
      marginTop: 10,
    },
    viewTextInput: {
      borderWidth: 1,
      // borderColor: customTheme.lightGray,
      borderRadius: 7,
      marginTop: 5,
      backgroundColor: '#f8f8f8',
      height: 110,
    },
    txtInput: {
      paddingLeft: 10,
      flex: 1,
      textAlignVertical: 'top',
      backgroundColor: GlobalColor.white[colorTheme || 'dark']
    },
    txtExperience: {
      color: GlobalColor.black[colorTheme || 'dark'],
      fontSize: 14,
      fontWeight: '500',
      fontFamily: 'Poppins',
      marginTop: 10,
    },
    viewSearch: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: 7,
      borderColor: GlobalColor.lightGray,
      marginTop: 10,
      justifyContent:'flex-end'
    },
    imgSearch: {
      height: 20,
      width: 20,
      marginHorizontal: 15,
    },
    imgLine: {
      width: 1,
      height: 25,
    },
    error: {
      color: GlobalColor.error,
    },
    viewFile: {
      flexDirection: 'row',
    },
    touchUpload: {
      backgroundColor: GlobalColor.amber,
      justifyContent: 'center',
      alignItems: 'center',
      width: '30%',
      borderTopRightRadius: 7,
      borderBottomRightRadius: 7,
    },
    viewChoose: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderTopLeftRadius: 7,
      borderBottomLeftRadius: 7,
      borderRightWidth: 0,
      borderColor: GlobalColor.lightGray,
      flex: 1,
      paddingVertical: 8,
    },
    imgMirror: {
      height: 20,
      width: 20,
      marginHorizontal: 15,
    },
    txtChoose: {
      color: GlobalColor.textInputGrey,
      marginLeft: 10,
      fontSize: 12,
      fontWeight: '400',
    },
    txtUpload: {
      color: GlobalColor.white[colorTheme || 'dark'],
      fontSize: 14,
      fontWeight: '500',
      fontFamily: 'Poppins',
    },
    
  });

  const [isModalVisible, setModalVisible] = useState(false);
  const [LocalLoading, setLocalLoading] = useState(false);
  const [isEdit, setIsEdit] = useState<string | any>('');
  const [articleData, setArticleData] = useState<IPost | any>([]);
  const [state, setState] = useState({
    title: '',
    content: '',
    picture: {} as any,
    status: '',
    type: '',
    video: {} as any,
    postType: '',
  });
  const [isAboutFocused, setIsAboutFocused] = useState(false);

  const handleAboutFocus = () => {
    setIsAboutFocused(true);
  };

  const handleAboutBlur = () => {
    setIsAboutFocused(false);
  };

  const [errorTitle, setErrorTitle] = useState<string>('');
  const [errorDetail, setErrorDetail] = useState<string>('');
  const [errorStatus, setErrorStatus] = useState<string>('');
  const [errorSelected, setErrorSelected] = useState<String>('');
  const [errorSelectedVideo, setErrorSelectedVideo] = useState<String>('');
  const [errorType, setErrorType] = useState<String>('');
  const [errorPostType, setErrorPostType] = useState<String>('');

  const emptyState = () => {
    setState({
      title: '',
      content: '',
      picture: '',
      status: '',
      type: '',
      video: '',
      postType: '',
    });
  };
  const emptyErrorState = () => {
    setErrorTitle('');
    setErrorDetail('');
    setErrorStatus('');
    setErrorSelected('');
    setErrorPostType('');
    setErrorType('');
  };

  const data = [
    { key: '1', value: 'Active' },
    { key: '0', value: 'Inactive' },
  ];

  const dataOfType = [
    { key: PostMediaType.VIDEO, value: PostMediaType.VIDEO },
    { key: PostMediaType.PICTURE, value: PostMediaType.PICTURE },
  ];

  const dataOfPostType = [
    { key: PostType.ARTICLE, value: PostType.ARTICLE },
    { key: PostType.STORY, value: PostType.STORY },
  ];

  const handleInputState = (name: string, value: string) => {
    setErrorTitle('');
    setErrorDetail('');
    setErrorStatus('');
    setErrorSelected('');
    setState(oldState => ({ ...oldState, [name]: value }));
  };

  const handleSelected = (val: any) => {
    setState(oldState => ({ ...oldState, status: val }));
    setErrorStatus('');
  };

  const handleType = (val: any) => {
    setState(oldState => ({ ...oldState, type: val }));
    setErrorType('');
  };

  const handlePostType = (val: any) => {
    setState(oldState => ({ ...oldState, postType: val }));
    setErrorPostType('');
  };

  const toggleModal = () => {
    emptyErrorState();
    setModalVisible(!isModalVisible);
  };

  const toggleAddArticleModal = () => {
    emptyState();
    emptyErrorState();
    toggleModal();
  };

  // const addArticle = async () => {
  //   const { name, details, status, picture, type, video, postType } = state;

  //   if (name.trim().length === 0 || name.trim().length === null) {
  //     return setErrorName('Name is required');
  //   }
  //   if (details.trim().length === 0 || details.trim().length === null) {
  //     return setErrorDetail('Details are required');
  //   }
  //   if (!status) {
  //     return setErrorStatus('Please select status');
  //   }
  //   if (!type) {
  //     return setErrorType('Please select Type');
  //   }

  //   if (type == PostMediaType.PICTURE && !picture) {
  //     return setErrorSelected('Please select picture');
  //   }
  //   if (type == PostMediaType.VIDEO && !video) {
  //     return setErrorSelected('Please select video');
  //   }

  //   if (!postType) {
  //     return setErrorSelected('Please select Post Type');
  //   }

  //   const formData = new FormData();
  //   formData.append('name', name);
  //   formData.append('details', details);
  //   formData.append('status', status);
  //   formData.append('type', type);
  //   if (type == PostMediaType.PICTURE) {
  //     formData.append('picture', picture);
  //   }

  //   if (type == PostMediaType.VIDEO) {
  //     formData.append('video', video);
  //   }

  //   formData.append('postType', postType);

  //   // try {
  //   //   setLocalLoading(true);
  //   //   const trainerApi = new ArticleApi();
  //   //   const apiRes = await trainerApi.addArticle(formData);
  //   //   if (apiRes.success) {
  //   //     Toast.show(apiRes.message, Toast.SHORT);
  //   //     toggleModal();
  //   //     initialise();
  //   //     return;
  //   //   }
  //   // } catch (error) {
  //   //   //   navigation.navigate(Navigate.SIGN_IN);

  //   //   console.log('adding article error', error);
  //   // } finally {
  //   //   setLocalLoading(false);
  //   // }
  // };

  // const editArticle = (item: IPost) => {

  //   console.log("item", item);

  //   setIsEdit(item.id);

  //   setState(oldState => ({ ...oldState, name: item.title }));
  //   setState(oldState => ({ ...oldState, details: item.content }));

  //   setState(oldState => ({ ...oldState, status: item.status }));
  //   setState(oldState => ({ ...oldState, type: item.type }));
  //   setState(oldState => ({ ...oldState, postType: item.postType }));
  //   if (item.picture) {
  //     setState(oldState => ({ ...oldState, picture: { name: item.picture } }));
  //   }
  //   if (item.video) {
  //     setState(oldState => ({ ...oldState, picture: { name: item.video } }));
  //   }
  //   toggleModal();
  // };

  const addArticle = async () => {
    const { title, content, status, picture, type, video, postType } = state;

    // Validations
    if (title.trim().length === 0) return setErrorTitle('Post title is required');
    if (content.trim().length === 0) return setErrorDetail('Post description are required');
    // if (!status) return setErrorStatus('Please select status');
    if (!type) return setErrorType('Please select Type');
    if (type === PostMediaType.PICTURE && !picture) return setErrorSelected('Please select picture');
    if (type === PostMediaType.VIDEO && !video) return setErrorSelected('Please select video');
    // if (!postType) return setErrorSelected('Please select Post Type');

    const article = {
      id: Date.now().toString(), // unique id
      title,
      content,
      // status,
      type,
      media: type === PostMediaType.PICTURE ? picture : video,
      // postType,
      createdAt: new Date().toISOString()
    };

    try {
      // Get existing articles
      const existingArticles = await AsyncStorage.getItem('articles');
      let articles = existingArticles ? JSON.parse(existingArticles) : [];

      // Add new article
      articles.push(article);

      // Save back to AsyncStorage
      await AsyncStorage.setItem('articles', JSON.stringify(articles));

      // Optional: UI feedback
      // Toast.show('Article saved successfully', Toast.SHORT);
      toggleModal();
      loadArticles();
    } catch (error) {
      console.log('Error saving article:', error);
    }
  };

  const submitEditArticle = async () => {
    const { title, content, status, picture, type, video, postType } = state;
    if (!title) {
      return setErrorTitle('Post title is required');
    }
    if (!content) {
      return setErrorDetail('Post description is required');
    }
    if (!status) {
      return setErrorStatus('Please select status');
    }

    if (!postType) {
      return setErrorStatus('Please select Post Type');
    }

    const formData = new FormData();
    formData.append('id', isEdit);
    formData.append('title', title);
    formData.append('content', content);
    formData.append('status', status);
    formData.append('type', type);
    formData.append('postType', postType);

    if (type == PostMediaType.PICTURE && picture.uri) {
      formData.append('picture', picture);
    }

    if (type == PostMediaType.VIDEO && video.uri) {
      formData.append('video', video);
    }

    // try {
    //   setLocalLoading(true);
    //   const trainerApi = new ArticleApi();
    //   const apiRes = await trainerApi.updateArticle(formData);

    //   if (apiRes.success) {
    //     Toast.show(apiRes.message, Toast.SHORT);
    //     toggleModal();
    //     initialise();
    //     setIsEdit(null);
    //     return;
    //   }
    // } catch (error) {
    //   console.log('submitEditArticle error', error);
    // } finally {
    //   setLocalLoading(false);
    // }
  };

  // const initialise = async () => {
  //   // setLoading(true);
  //   try {
  //     const trainerApi = new ArticleApi();
  //     const apiRes = await trainerApi.getArticle();

  //     if (apiRes.error) {
  //       return;
  //     }

  //     setArticleData(apiRes);
  //   } catch (error) {
  //     console.log('initialiseProfile error', error);
  //   } finally {
  //     // setLoading(false);
  //   }
  // };

  React.useEffect(() => {
    // initialise();
  }, []);

  const pickDocument = async (mediaType: string) => {
    try {
      const pickerResult = await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          mediaType === PostMediaType.PICTURE
            ? ['images']
            : ['videos'],
        allowsEditing: false,
      });

      if (pickerResult.canceled || pickerResult.assets.length === 0) {
        return;
      }

      const asset = pickerResult.assets[0];

      // Format the file object similar to your old DocumentPicker output
      const file = {
        uri: asset.uri,
        type: asset.type || (mediaType === PostMediaType.PICTURE ? 'image/jpeg' : 'video/mp4'),
        name: asset.fileName || `media.${mediaType === PostMediaType.PICTURE ? 'jpg' : 'mp4'}`,
      };

      if (mediaType === PostMediaType.PICTURE) {
        setState(oldState => ({ ...oldState, picture: file }));
        setErrorSelected('');
      } else if (mediaType === PostMediaType.VIDEO) {
        setState(oldState => ({ ...oldState, video: file }));
        setErrorSelectedVideo('');

        // Optional: Save to AsyncStorage if needed
        await AsyncStorage.setItem('SAVED_VIDEO_URI', asset.uri);
      }
    } catch (error) {
      console.log('Error picking media:', error);
      Alert.alert('Error', 'Something went wrong while picking media.');
    }
  };

  const [post, setPost] = useState<Array<IPost>>();
  console.log("post===>", post);

  const loadArticles = async () => {
    try {
      const storedArticles = await AsyncStorage.getItem('articles');
      const parsedArticles = storedArticles ? JSON.parse(storedArticles) : [];
      setPost(parsedArticles);
    } catch (error) {
      console.log('Error loading articles:', error);
    }
  };
  const isFocused = useIsFocused();
  useEffect(() => {
    loadArticles();
  }, [isFocused]);


  const renderItem = ({ item }: { item: IPost }) => {
    return (
      <View style={styles.viewList}>
        {/* {item.picture && item.type == PostMediaType.PICTURE  */}
        {item.type == PostMediaType.PICTURE
          && (
            <Image
              // source={{ uri: `${item.picture_path}/${item.picture}` }}
              source={{ uri: `${item?.media?.uri}` }}
              style={{ height: 100, width: 170 }}
            />
          )}

        {/* {item?.video && item.type == PostMediaType.VIDEO  */}
        {item.type == PostMediaType.VIDEO
          && (
            <View style={{ width: 170, backgroundColor: 'red' }}>
              {/* <VideoPlayer
                source={{ uri: `${item.video_path}/${item.video}` }}
                style={{ height: 100, width: '100%' }}
                tapAnywhereToPause={true}
                paused={true}
                disableVolume={true}
                disableFullscreen={true}
                disableSeekbar={true}
                disableBack={true}
                videoStyle={{ width: '100%' }}
              /> */}
              <Video
                source={{ uri: item?.media?.uri }}
                style={{ height: 100, width: '100%' }}
                useNativeControls
                isLooping
              />
            </View>
          )}

        <View
          style={{ flex: 1, paddingLeft: 10 }}>
          <View style={styles.viewTitle}>
            <Text numberOfLines={1} style={styles.txtTitle}>{item.title}</Text>
            <TouchableOpacity
            // onPress={() => editArticle(item)}
            >
              <Image
                source={NewEditIcon}
                style={{ height: 20, width: 20 }}
              />
            </TouchableOpacity>
          </View>
          <View style={{ justifyContent: "space-between", flex: 1 }}>
            <Text numberOfLines={3} style={styles.txtContent}>{item.content}</Text>
            <View style={styles.viewLike}>
              <Image
                source={LikeIcon}
                style={{ height: 20, width: 20 }}
              />
              <Text style={styles.txtNumber}>{item.totalLike}</Text>
            </View>
          </View>

        </View>
      </View>
    );
  };

  return (
    <SafeAreaView>
      <Image source={ImgTwo} style={StyleSheet.absoluteFillObject} blurRadius={40}/>
      <CommonHeader onPress={toggleAddArticleModal} title={"My Post"} EditIcon={EditIcon} navigation={navigation} />
      <View style={styles.viewMain}>
        {post && post.length < 1 ? (
          <Text
            style={{
              fontSize: 20,
              color: GlobalColor?.textInputGrey,
              marginVertical: 20,
              textAlign: 'center',
            }}>
            No Posts Yet
          </Text>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={post}
            renderItem={renderItem}
            keyExtractor={(item: any) => item.id}
          />
        )}
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={toggleModal}>
        {/* Your modal content goes here */}
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              {/* Add your filter components here */}
              <View style={styles.viewCross}>
                <Text style={{ color: GlobalColor.black[colorTheme || 'dark'], fontSize: GlobalFontSize.size_base, fontWeight: '600' }}>Add/Edit Articles</Text>

                <TouchableOpacity onPress={toggleModal}>
                  <Image
                    source={CrossIcon}
                    style={styles.Cross}
                  />
                </TouchableOpacity>
              </View>
              <TextInputComponent
                viewContainerTextInputStyle={{ marginTop: '2%' }}
                title="Post Title"
                value={state.title}
                onChangeText={(e: string) => handleInputState('title', e)}
                error={errorTitle}
              />
              <TextInputComponent
                viewContainerTextInputStyle={{ marginTop: '2%' }}
                textInputStyle={{ paddingTop: '4%' }}
                title="Post Description"
                // placeholder="Type..."
                multiline={true}
                value={state.content}
                onChangeText={(e: string) => handleInputState('content', e)}
                error={errorDetail}
              />
              {/* <TextInputComponent
                viewTnputStyle={{ backgroundColor: '#f8f8f8' }}
                title="Article Title"
                image={require('../../assets/Articles/smallcaps.png')}
                placeholder="Title"
               value={state.name}
                onChangeText={(e: string) => handleInputState('name', e)}
                error={errorName}
              /> */}
              {/* <Text style={styles.txtDescription}>Post Description</Text> */}
              {/* <View
                style={[
                  styles.viewTextInput,
                  {
                    borderColor: isAboutFocused
                      ? GlobalColor.amber
                      : errorDetail
                        ? GlobalColor.error
                        : GlobalColor.lightGray,
                  },
                ]}> */}
              {/* <TextInput
                placeholder="Type..."
                multiline={true}
                style={styles.txtInput}
                value={state.details}
                onChangeText={(e: string) => handleInputState('details', e)}
                onFocus={handleAboutFocus}
                onBlur={handleAboutBlur}
                error={errorDetail}
              /> */}
              {/* </View> */}
              {/* {errorDetail ? (
                <Text style={{ color: GlobalColor.error, marginTop: 5 }}>
                  {errorDetail}
                </Text>
              ) : (
                ''
              )} */}
              {/* <Text style={styles.txtExperience}>Status</Text>
              <View style={styles.viewSearch}>
                <Image
                  source={SmsIcon}
                  style={styles.imgSearch}
                />
                <Image
                  source={VerticalLineIcon}
                  style={styles.imgLine}
                />
                <View style={{ flex: 1 }}>
                  <SelectList
                    setSelected={handleSelected}
                    data={data}
                    save="key"
                    boxStyles={{ borderWidth: 0 }}
                    dropdownStyles={{ borderColor: 'transparent' }}
                    dropdownTextStyles={{ color: GlobalColor.textInputGrey }}
                    defaultOption={
                      {
                        key: state.status,
                        value: state.status == '1' ? 'Active' : 'Inactive',
                      }
                    }
                    placeholder="Select Status"
                  //   error={errorName}
                  />
                </View>
              </View>
              {errorStatus ? (
                <Text style={{ color: GlobalColor.error, marginTop: 5 }}>
                  {errorStatus}
                </Text>
              ) : (
                ''
              )} */}

              <Text style={styles.txtExperience}>Type</Text>
              <View style={styles.viewSearch}>
              <View
                style={{
                  flexDirection: 'row',
                  position: 'absolute',
                  flex: 0.1,
                  top: 10,
                  left: 0,
                  alignItems: 'center',
                }}>
                <Image
                  source={SmsIcon}
                  style={styles.imgSearch}
                />
                <Image
                  source={VerticalLineIcon}
                  style={styles.imgLine}
                />
                </View>
                <View style={{ flex: 0.89 }}>
                  <SelectList
                    setSelected={handleType}
                    data={dataOfType}
                    save="key"
                    boxStyles={{ borderWidth: 0 }}
                    dropdownStyles={{ borderColor: 'transparent' }}
                    dropdownTextStyles={{ color: GlobalColor.black[colorTheme || 'dark'] }}
                    defaultOption={{
                      key: state.type,
                      value: state.type,
                    }}
                    placeholder="Select Type"
                    searchicon={true}
                  //   error={errorName}
                  />
                </View>
              </View>
              {errorType ? (
                <Text style={{ color: GlobalColor.error, marginTop: 5 }}>
                  {errorType}
                </Text>
              ) : (
                ''
              )}

              {/* <Text style={styles.txtExperience}>Post Type</Text>
              <View style={styles.viewSearch}>
                <Image
                  source={SmsIcon}
                  style={styles.imgSearch}
                />
                <Image
                  source={VerticalLineIcon}
                  style={styles.imgLine}
                />
                <View style={{ flex: 1 }}>
                  <SelectList
                    setSelected={handlePostType}
                    data={dataOfPostType}
                    save="key"
                    boxStyles={{ borderWidth: 0 }}
                    dropdownStyles={{ borderColor: 'transparent' }}
                    dropdownTextStyles={{ color: GlobalColor.textInputGrey }}
                    defaultOption={{
                      key: state.postType,
                      value: state.postType,
                    }}
                    placeholder="Select Post Type"
                  //   error={errorName}
                  />
                </View>
              </View>
              {errorPostType ? (
                <Text style={{ color: GlobalColor.error, marginTop: 5 }}>
                  {errorPostType}
                </Text>
              ) : (
                ''
              )} */}

              <Text style={styles.txtExperience}>File</Text>
              <TouchableOpacity onPress={() => pickDocument(state.type)}>
                <View style={{ flexDirection: 'row', marginTop: 10 }}>
                  <View style={styles.viewChoose}>
                    <Image
                      source={MirroringIcon}
                      style={styles.imgMirror}
                    />
                    <Image
                      source={VerticalLineIcon}
                      style={styles.imgLine}
                    />

                    <Text style={styles.txtChoose}>
                      {state?.picture?.name
                        ? state?.picture?.name
                        : state?.video?.name
                          ? state?.video?.name
                          : 'Choose file'}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.touchUpload}
                    onPress={() => pickDocument(state.type)}>
                    <Text style={styles.txtUpload}>Upload</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
              {errorSelected ? (
                <Text style={{ color: GlobalColor.error, marginTop: 5 }}>
                  {errorSelected}
                  {errorSelectedVideo}
                </Text>
              ) : (
                ''
              )}

              {isEdit ? (
                <CustomButtonComponent
                  style={{ marginHorizontal: 0, marginTop: '4%' }}
                  loading={LocalLoading}
                  onPress={() => {
                    submitEditArticle();
                  }}
                  title="Update"
                  colors={["#FFBF00", "#EADDCA"]}
                />
              ) : (
                <CustomButtonComponent
                  style={{ marginHorizontal: 0, marginTop: '4%' }}
                  loading={LocalLoading}
                  onPress={() => {
                    addArticle();
                  }}
                  title="Add Article"
                  colors={["#FFBF00", "#EADDCA"]}
                />
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default AddPostScreen;
