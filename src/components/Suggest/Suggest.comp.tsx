import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from './styles';

type IProps = {
  suggest: {
    name: string;
    caption: string;
    image: string;
  };
};

export default function SuggestComp({ suggest }: IProps) {
  const { name, caption, image } = suggest ?? {};

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: image }} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.caption}>{caption}</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}> Follow</Text>
      </TouchableOpacity>
    </View>
  );
}
