import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from 'react-native';
import { TextInput } from 'react-native';
import { View } from 'react-native';

const App = () => {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [display, setdisplay] = useState(false);
  const [showPassword, setshowPassword] = useState(false);

  const clearData = () => {
    setdisplay(false), setname('');
    setemail('');
    setpassword('');
  };

  return (
    <SafeAreaView>
      <Text style={styles.heading}>Enter Name</Text>
      <TextInput
        style={styles.inputText}
        onChangeText={text => setname(text)}
        placeholder="Enter Your Name"
        value={name}
      />
      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.inputText, styles.other]}
          onChangeText={text => setpassword(text)}
          secureTextEntry={!showPassword}
          placeholder="Enter Your Password"
          value={password}
        />
        <Pressable
          style={styles.showBtn}
          onPress={() => setshowPassword(!showPassword)}
        >
          <Text style={{ color: 'white', fontSize: 14 }}>
            {showPassword ? 'Hide' : 'Show'}
          </Text>
        </Pressable>
      </View>
      <TextInput
        style={styles.inputText}
        onChangeText={text => setemail(text)}
        placeholder="Enter Your Email"
        value={email}
      />
      <View style={styles.btnContainer}>
        <Pressable style={styles.btn} onPress={() => setdisplay(true)}>
          <Text style={styles.btnText}>Submit</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={clearData}>
          <Text style={styles.btnText}>Clear</Text>
        </Pressable>
      </View>

      <View>
        {display ? (
          <View>
            <Text
              style={{ fontSize: 18, paddingBottom: 7, marginHorizontal: 15 }}
            >
              User Name Is : {name}
            </Text>
            <Text
              style={{ fontSize: 18, paddingBottom: 7, marginHorizontal: 15 }}
            >
              User Password Is : {password}
            </Text>
            <Text
              style={{ fontSize: 18, paddingBottom: 7, marginHorizontal: 15 }}
            >
              User Email Is : {email}
            </Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  heading: {
    fontSize: 20,
    marginHorizontal: 15,
    fontWeight: '500',
  },

  inputText: {
    fontSize: 16,
    color: 'black',
    borderWidth: 2,
    borderColor: 'black',
    marginHorizontal: 15,
    marginVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 15,
  },

  btn: {
    width: 170,
    backgroundColor: 'black',
    paddingVertical: 15,
    marginHorizontal: 15,
    borderRadius: 15,
    marginVertical: 15,
  },

  btnText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    textAlignVertical: 'center',
  },

  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  showBtn: {
    position: 'absolute',
    right: 25,
    borderColor: 'black',
    borderWidth: 1,
    padding: 15,
    borderRadius: 15,
    backgroundColor: 'black',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  other: {
    width: 300,
  },
});
