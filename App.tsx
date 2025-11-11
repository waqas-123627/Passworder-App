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

import { Button, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const App = () => {
  const [user, setuser] = useState('');

  const setdata = async () => {
    await AsyncStorage.setItem('name', 'Waqas ');
  };

  const getData = async () => {
    const name = await AsyncStorage.getItem('name');
    setuser(name);
  };

  const removeData = async () => {
    await AsyncStorage.removeItem('name');
    setuser('');
  };

  return (
    <SafeAreaView style={styles.main}>
      <StatusBar barStyle={'dark-content'} />
      <Text>Hello Sir</Text>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  main: {
    gap: 15,
    marginHorizontal: 20,
  },
});
