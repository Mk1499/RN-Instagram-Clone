import { View, Text, ScrollView, FlatList, Image } from 'react-native';
import React from 'react';
import styles from './styles';
import StoryCardComp from '../../components/StoryCard/StoryCard.comp';
import { HeartIcon, Logo, MessageIcon } from '../../../assets/images/index';

import stories from '../../utils/mocks/stories';
import PostComponent from '../../components/Post/Post.comp';
import posts from '../../utils/mocks/posts';
import SuggestComp from '../../components/Suggest/Suggest.comp';
import suggessions from '../../utils/mocks/suggests';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerSection}>
        <Image style={styles.logoImg} source={Logo} />
        <View style={styles.headerIconsCont}>
          <Image style={styles.heartIcon} source={HeartIcon} />
          <Image style={styles.shaerIcon} source={MessageIcon} />
        </View>
      </View>

      <View style={styles.storySection}>
        <FlatList
          data={stories}
          renderItem={({ item }) => (
            <StoryCardComp img={item?.img} name={item?.name} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.postsSection}>
        <PostComponent post={posts[0]} />
      </View>

      <View style={styles.suggestSection}>
        <View style={styles.suggestHeader}>
          <Text style={styles.suggestTitle}>Suggested for You</Text>
          <Text style={styles.seeAllText}>See All</Text>
        </View>

        <FlatList
          data={suggessions}
          renderItem={({ item }) => <SuggestComp suggest={item} />}
          horizontal
        />
      </View>

      <FlatList
        data={posts.slice(1)}
        renderItem={({ item }) => <PostComponent post={item} />}
      />
    </ScrollView>
  );
}
