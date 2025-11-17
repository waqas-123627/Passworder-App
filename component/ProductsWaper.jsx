// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Touchable } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Home from './component/HomeScreen';
// import Cart from './component/CartScreen';
// import Profile from './component/ProfileScreen';
// import { NavigationContainer } from '@react-navigation/native';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import CartIcon from 'react-native-vector-icons/AntDesign';
// import ProfileIcon from 'react-native-vector-icons/AntDesign';
// import { StatusBar } from 'react-native';

// const Tab = createBottomTabNavigator();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <StatusBar barStyle={'dark-content'} />
//       <Tab.Navigator
//         screenOptions={{
//           headerShown: false,
//           tabBarActiveTintColor: '#3CB371',
//           tabBarInactiveTintColor: 'gray',
//           tabBarStyle: {
//             backgroundColor: '#fff',
//             borderTopWidth: 0,
//             elevation: 8,
//             height: 70,
//             paddingBottom: 15,
//           },
//         }}
//       >
//         <Tab.Screen
//           name="Home"
//           component={Home}
//           options={{
//             tabBarIcon: ({ size, color }) => (
//               <AntDesign name="home" color={color} size={size} />
//             ),
//           }}
//         />
//         <Tab.Screen
//           name="Cart"
//           component={Cart}
//           options={{
//             tabBarIcon: ({ size, color }) => (
//               <CartIcon name="shoppingcart" color={color} size={size} />
//             ),
//             animation: 'fade',
//           }}
//         />
//         <Tab.Screen
//           name="Profile"
//           component={Profile}
//           options={{
//             tabBarIcon: ({ size, color }) => (
//               <ProfileIcon name="user" color={color} size={size} />
//             ),
//           }}
//         />
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   header: {
//     flex: 1,
//     backgroundColor: 'white',
//   },
// });

// Practics

import {
  Button,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useRef, useState } from 'react';
import Header from './Header';
import Products from './Products';

const ProductsWaper = ({ navigation }) => {
  const products = [
    {
      name: 'Samsung Mobile',
      color: 'white',
      prices: 30000,
      image:
        'https://cubeonline.pk/cdn/shop/files/Samsung-Galaxy-S24-Ultra-Titanium-Gray-6_1024x1024.jpg?v=1708499718',
    },
    {
      name: 'I Phone',
      color: 'white',
      prices: 30000,
      image:
        'https://cubeonline.pk/cdn/shop/files/Samsung-Galaxy-S24-Ultra-Titanium-Gray-6_1024x1024.jpg?v=1708499718',
    },
    {
      name: 'Nokia Mobile',
      color: 'white',
      prices: 6000,
      image:
        'https://cubeonline.pk/cdn/shop/files/Samsung-Galaxy-S24-Ultra-Titanium-Gray-6_1024x1024.jpg?v=1708499718',
    },
  ];
  return (
    <View style={styles.main}>
      <StatusBar barStyle={'dark-content'} />
      <Button
        title="Go To User List"
        onPress={() => navigation.navigate('User')}
      />
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        {products.map((item, index) => (
          <Products key={index} item={item} />
        ))}
      </ScrollView>
    </View>
  );
};

export default ProductsWaper;

const styles = StyleSheet.create({
  main: {
    backgroundColor: 'white',
    gap: 15,
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  Text: {
    fontSize: 17,
  },

  image: {
    width: 150,
    height: 150,
  },
});
