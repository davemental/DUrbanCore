import { FlatList, useColorScheme, Text, View, Pressable, useWindowDimensions  } from 'react-native'
import React, { useEffect, useState } from 'react'
import useAxios from "../../services/useAxios";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from "expo-router";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../../constants/Colors';

// components
import ThemedView from '../../components/ThemedView'
import ProductCard from '../../components/ProductCard';
import ThemedText from '../../components/ThemedText';

const products = () => {
  const axiosInstance = useAxios();
  const { width: screenWidth } = useWindowDimensions();
  const [products, setProducts] = useState([]);
  const router = useRouter()
  
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;


  const numColumns = 3;
  const horizontalPadding = 10 * 2;
  const gap = 20;

  const totalGap = gap * (numColumns - 1);
  const availableWidth = screenWidth - horizontalPadding - totalGap;
  const itemWidth = availableWidth / numColumns;

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {

        const response = await axiosInstance.get('/api/products');
        setProducts(response.data);
        
      } catch (error) {
        console.log(error)
      }
    }

     fetchAllProducts();
  }, [])

  return (
    <ThemedView safe={true}>
      
      <View className="flex-row w-full pt-4">
        <View className="w-1/2">
          <View className="flex-row items-center gap-1 pl-1">
            <Pressable onPress={() => router.push('/dashboard')}>
              <AntDesign name="arrowleft" size={24} color={theme.text} />
            </Pressable>
              
            
              <ThemedText className="text-2xl"> 
                Dashboard
              </ThemedText>
            </View>
        </View>
        
         <View className="w-1/2">
          <View className="flex items-end pr-2">
             <Pressable onPress={() => router.push('/dashboard')}>
              <MaterialIcons name="add-circle" size={24} color={theme.success} />
            </Pressable>
           </View>
        </View>
      </View>

      <FlatList 
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard {...item} width={itemWidth} />
        )}
        numColumns={numColumns}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: gap,
          marginTop: 10,
          marginBottom: 10,
        }}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 40,
          paddingTop: 10,
        }}
      />

    </ThemedView>
  )
}

export default products