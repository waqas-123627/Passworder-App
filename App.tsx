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

// import { StatusBar, StyleSheet } from 'react-native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { NavigationContainer } from '@react-navigation/native';
// import ProductsWaper from './component/ProductsWaper';
// import UserList from './component/UserList';

// const Stack = createNativeStackNavigator();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <StatusBar barStyle={'dark-content'} />
//       <Stack.Navigator>
//         <Stack.Screen name="Home" component={ProductsWaper} />
//         <Stack.Screen name="User" component={UserList} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;

// const styles = StyleSheet.create({});

// @ts-check@Scend Thing

import { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

///From Validtion
import * as Yup from 'yup';
import { Formik } from 'formik';

const passwordSchem = Yup.object().shape({
  passwordLength: Yup.number()
    .min(4, 'Should be min of 4')
    .max(12, 'Should be mix of 12')
    .required('Length is requird'),
});
17;
const App = () => {
  const [password, setpassword] = useState('');
  const [isPassGenerated, setisPassGenerated] = useState(false);

  const [lowercase, setlowercase] = useState(true);
  const [uppercase, setuppercase] = useState(false);
  const [numbers, setnumbers] = useState(false);
  const [symbols, setsymbols] = useState(false);

  const generatedPassString = (passwordLength: number) => {
    let characterList = '';

    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const digitChars = '123456789';
    const specialChars = '!@#$%^&*()_+';

    if (uppercase) {
      characterList += upperCaseChars;
    }
    if (lowercase) {
      characterList += lowerCaseChars;
    }
    if (numbers) {
      characterList += digitChars;
    }
    if (symbols) {
      characterList += specialChars;
    }

    const passwordResult = createPassword(characterList, passwordLength);
    setpassword(passwordResult);
    setisPassGenerated(true);
  };

  const createPassword = (characters: string, passwordLength: number) => {
    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.round(Math.random() * characters.length);
      result += characters.charAt(characterIndex);
    }
    return result;
  };

  const resetPasswordState = () => {
    setpassword('');
    setisPassGenerated(false);
    setlowercase(true);
    setuppercase(false);
    setnumbers(false);
    setsymbols(false);
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled">
      <SafeAreaView style={styles.appContainer}>
        <StatusBar barStyle={'dark-content'} />
        <View style={styles.formContainer}>
          <Text style={styles.logoApp}>Password Generator</Text>
          <Formik
            initialValues={{ passwordLength: '' }}
            validationSchema={passwordSchem}
            onSubmit={values => {
              generatedPassString(Number(values.passwordLength));
            }}
          >
            {({
              values,
              errors,
              touched,
              isValid,
              handleChange,
              handleSubmit,
              handleReset,
              /* and other goodies */
            }) => (
              <>
                <View style={styles.inputWrapper}>
                  <View>
                    <Text style={styles.heading}>Password Length :</Text>
                    {touched.passwordLength && errors.passwordLength && (
                      <Text style={styles.errorText}>
                        {errors.passwordLength}
                      </Text>
                    )}
                  </View>
                  <TextInput
                    style={styles.inputStyle}
                    value={values.passwordLength}
                    onChangeText={handleChange('passwordLength')}
                    placeholder="Ex. 8"
                    keyboardType={'numeric'}
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Lowercase :</Text>
                  <BouncyCheckbox
                    style={styles.checkboxStyle}
                    isChecked={lowercase}
                    onPress={() => setlowercase(!lowercase)}
                    fillColor="#29AB87"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Uppercase :</Text>
                  <BouncyCheckbox
                    style={styles.checkboxStyle}
                    isChecked={uppercase}
                    onPress={() => setuppercase(!uppercase)}
                    fillColor="#0f2a85ff"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Number :</Text>
                  <BouncyCheckbox
                    style={styles.checkboxStyle}
                    isChecked={numbers}
                    onPress={() => setnumbers(!numbers)}
                    fillColor="#cb15dbff"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Text style={styles.heading}>Include Symbols :</Text>
                  <BouncyCheckbox
                    style={styles.checkboxStyle}
                    isChecked={symbols}
                    onPress={() => setsymbols(!symbols)}
                    fillColor="#8815d4ff"
                  />
                </View>
                <View style={styles.formAction}>
                  <TouchableOpacity
                    disabled={!isValid}
                    style={styles.primaryBtn}
                    onPress={handleSubmit}
                  >
                    <Text style={styles.btnText}>Generate Password</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryBtn}
                    onPress={() => {
                      handleReset();
                      resetPasswordState();
                    }}
                  >
                    <Text style={styles.btnText}>Rest</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>
        </View>
        {isPassGenerated ? (
          <View style={styles.cards}>
            <Text style={styles.subTitle}>Result :</Text>
            <Text style={styles.description}>Long Press to copy</Text>
            <Text selectable={true} style={styles.mainThing}>
              {password}
            </Text>
          </View>
        ) : null}
      </SafeAreaView>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    marginHorizontal: 20,
  },

  formContainer: {
    flex: 1,
  },

  logoApp: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222',
    marginBottom: 20,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    backgroundColor: '#F6F6F6',
    padding: 14,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  heading: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },

  inputStyle: {
    borderColor: '#ccc',
    borderWidth: 1,
    width: 90,
    height: 40,
    textAlign: 'left',
    borderRadius: 10,
    fontSize: 16,
    paddingLeft: 10,
    color: '#333',
    backgroundColor: '#fff',
  },

  checkboxStyle: {
    width: 40,
    alignItems: 'flex-end',
  },

  formAction: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    marginTop: 30,
  },

  primaryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 13,
    backgroundColor: '#29AB87',
    borderRadius: 12,
    minWidth: 150,
    alignItems: 'center',
    shadowColor: '#29AB87',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  secondaryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 13,
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#FF6B6B',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  cards: {
    marginTop: 30,
    borderRadius: 16,
    backgroundColor: '#111',
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },

  subTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  description: {
    color: '#bbb',
    fontSize: 13,
    marginBottom: 15,
  },

  mainThing: {
    color: 'white',
    fontSize: 28,
    textAlign: 'center',
    marginTop: 5,
    letterSpacing: 2,
    fontWeight: '700',
  },

  errorText: {
    color: 'red',
  },
});
