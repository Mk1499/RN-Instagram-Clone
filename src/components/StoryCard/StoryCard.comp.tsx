import { View, Text, Image } from 'react-native';
import React from 'react';
import styles from './styles';

type IProps = {
  img: string;
  name: string;
};

export default function StoryCardComp({ img, name }: IProps) {
  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <Image
          source={{
            uri: img,
          }}
          style={styles.img}
        />
      </View>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}
