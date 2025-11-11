import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';

const Login = props => {
  const [name, setname] = useState('');
  const age = 45;

  const hanleNavigate = () => {
    props.navigation.navigate('Home', { name, age });
    setname('');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Login</Text>
      <TextInput
        value={name}
        onChangeText={text => setname(text)}
        placeholder="Enet Your Name"
      />
      <Button title="Go To Home" onPress={() => hanleNavigate()} />
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({});
