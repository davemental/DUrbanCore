import React, { useState } from 'react';
import { Image, View, StyleSheet } from 'react-native';

const ProductImage = ({ featuredImage }) => {
  const [hasError, setHasError] = useState(false);

  const imageUrl = `${process.env.EXPO_PUBLIC_APP_STORAGE_URL}/${featuredImage}`;
  const placeholder = require('../assets/no-image.jpg'); // local image

  return (
    <View style={styles.imageWrapper}>
      <Image
        source={
          hasError
            ? placeholder
            : { uri: imageUrl }
        }
        style={styles.image}
        resizeMode="cover"
        onError={() => setHasError(true)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  imageWrapper: {
    width: '100%',
    height: 103,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default ProductImage;
