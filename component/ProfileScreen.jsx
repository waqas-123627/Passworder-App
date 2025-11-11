import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Payment from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import Help from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import Logout from 'react-native-vector-icons/AntDesign';

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('Cart')}>
          <Ionicons
            name="chevron-back"
            color="#000"
            size={24}
            style={styles.backIcon}
          />
        </Pressable>
        <Text style={styles.topText}>Profile</Text>
        <AntDesign
          name="setting"
          color="#000"
          size={24}
          style={styles.backIcon}
        />
      </View>
      <View style={styles.profile}>
        <Image
          source={require('../Image/profile (2).png')}
          style={styles.profileImage}
        />

        <View>
          <Text style={styles.profileTexr}>Waqas Ahmad</Text>
          <Text style={{ fontSize: 15 }}>waqasahmad74gmail.com</Text>
        </View>
      </View>
      <View style={styles.pfOptions}>
        <View style={styles.fristOp}>
          <View style={styles.options}>
            <Octicons name="history" color="green" size={22} />
            <Text style={{ fontSize: 18, fontWeight: '500' }}>
              Booking History
            </Text>
          </View>
          <MaterialIcons name="navigate-next" color="#000" size={24} />
        </View>
        <View style={styles.fristOp}>
          <View style={styles.options}>
            <Payment name="payment" color="green" size={22} />
            <Text style={{ fontSize: 18, fontWeight: '500' }}>
              Payment Detail
            </Text>
          </View>
          <MaterialIcons name="navigate-next" color="#000" size={24} />
        </View>
        <View style={styles.fristOp}>
          <View style={styles.options}>
            <Feather name="lock" color="green" size={22} />
            <Text style={{ fontSize: 18, fontWeight: '500' }}>
              Privacy Policy
            </Text>
          </View>
          <MaterialIcons name="navigate-next" color="#000" size={24} />
        </View>
        <View style={styles.fristOp}>
          <View style={styles.options}>
            <Help name="help-circle" color="green" size={22} />
            <Text style={{ fontSize: 18, fontWeight: '500' }}>Help Center</Text>
          </View>
          <MaterialIcons name="navigate-next" color="#000" size={24} />
        </View>
      </View>
      <View style={styles.logout}>
        <Pressable style={styles.btn}>
          <Logout name="logout" color="white" size={22} />
          <Text style={styles.btnText}>Logout</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 15,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backIcon: {
    backgroundColor: '#F6F6F6',
    padding: 10,
    borderRadius: 30,
  },

  topText: {
    fontSize: 22,
    fontWeight: '500',
  },

  profile: {
    alignItems: 'center',
    marginVertical: 15,
  },

  profileImage: {
    height: 120,
    width: 120,
  },

  profileTexr: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '500',
  },

  pfOptions: {
    marginTop: 12,
    gap: 15,
  },

  fristOp: {
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: '#d8d8d8ff',
    borderWidth: 1,
    flexDirection: 'row',
    padding: 10,
    borderRadius: 10,
  },

  options: {
    flexDirection: 'row',
    gap: 13,
    alignItems: 'center',
  },

  btn: {
    flexDirection: 'row',
    gap: 8,
    width: 110,
    marginTop: 12,
    padding: 12,
    backgroundColor: '#FD4545',
    borderRadius: 10,
  },

  btnText: {
    fontSize: 15,
    color: 'white',
  },

  logout: {
    flex: 1,
  },
});
