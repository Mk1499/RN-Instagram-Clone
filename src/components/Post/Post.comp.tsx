import { View, Text, Image, FlatList } from 'react-native';
import React from 'react';
import styles from './styles';
import {
  moreIcon,
  CommentIcon,
  HeartIcon,
  MessageIcon,
  SaveIcon,
} from '../../../assets/images';

type IProps = {
  post: {
    user: {
      name: string;
      image: string;
    };
    postImage: string[];
    likes: number;
    description: string;
  };
};

export default function PostComponent({ post }: IProps) {
  function renderPostItem(imgURL: string) {
    return (
      <View style={styles.postImageCont}>
        <Image
          style={styles.postIamge}
          source={{
            uri: imgURL,
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <View style={styles.userData}>
          <View style={styles.userImageCont}>
            <Image
              style={styles.userImage}
              source={{
                uri: post?.user?.image,
              }}
            />
          </View>
          <Text style={styles.userName}>{post?.user.name}</Text>
        </View>
        <Image style={styles.headerIcon} source={moreIcon} />
      </View>
      <FlatList
        data={post.postImage ?? []}
        renderItem={({ item }) => renderPostItem(item)}
        horizontal
        pagingEnabled
      />
      <View style={styles.iconsContSection}>
        <View style={styles.startIcons}>
          <Image source={HeartIcon} style={styles.icon} />
          <Image source={CommentIcon} style={styles.icon} />
          <Image source={MessageIcon} style={styles.icon} />
        </View>
        <Image source={SaveIcon} style={styles.icon} />
      </View>

      <View style={styles.postInfoSection}>
        <Text style={styles.likesText}>{post?.likes} likes</Text>
        <Text style={styles.descriptionText}>{post?.description}</Text>
      </View>
    </View>
  );
}
