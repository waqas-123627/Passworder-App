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
  Alert,
  Button,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const [name, setname] = useState('');
  const [age, setage] = useState('');
  const [email, setemail] = useState('');

  const savaData = async () => {
    if (!name.trim() || !age.trim() || !email.trim()) {
      Alert.alert('Error', 'Please fill all fields before saving ');
      return;
    }

    const url = 'http://10.0.2.2:3000/users';
    let result = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, age, email }),
    });
    result = await result.json();
    setname('');
    setage('');
    setemail('');
  };

  return (
    <SafeAreaView style={styles.main}>
      <StatusBar barStyle={'dark-content'} />
      <Text style={{ fontSize: 22 }}>API</Text>
      <TextInput
        value={name}
        onChangeText={text => setname(text)}
        placeholder="Enter Your Name"
        style={styles.inPut}
      />
      <TextInput
        value={age}
        onChangeText={text => setage(text)}
        placeholder="Enter Your Aga"
        style={styles.inPut}
      />
      <TextInput
        value={email}
        onChangeText={text => setemail(text)}
        placeholder="Enter Your Email"
        style={styles.inPut}
      />
      <Button title="Sava" onPress={savaData} />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: 20,
    gap: 10,
  },

  inPut: {
    borderColor: '#555',
    borderWidth: 1,
    paddingHorizontal: 12,
    borderRadius: 20,
    fontSize: 16,
  },
});
