import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import Entypo from 'react-native-vector-icons/Entypo';

import { useNavigation } from '@react-navigation/native';

const CartScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('Home')}>
          <Ionicons
            name="chevron-back"
            color="#000"
            size={24}
            style={styles.backIcon}
          />
        </Pressable>
        <Text style={styles.topText}>My Cart</Text>
        <Feather
          name="more-vertical"
          color="#000"
          size={24}
          style={styles.backIcon}
        />
      </View>
      <View style={styles.cardContainer}>
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={require('../Image/Cards.png')} />
        </View>
        <View style={styles.cardText}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>
            TMA-2 HD Wireless
          </Text>
          <Text style={{ fontSize: 15, color: '#555' }}>Good One</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>$350</Text>
        </View>
        <View style={styles.cardIcon}>
          <View style={styles.container}>
            <TouchableOpacity style={styles.pulsBtn}>
              <Octicons name="plus" color="white" size={18} />
            </TouchableOpacity>
            <Text style={styles.amount}>2</Text>
            <TouchableOpacity style={styles.minuBtn}>
              <Entypo name="minus" color="#000" size={18} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.cardContainer}>
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={require('../Image/Cards.png')} />
        </View>
        <View style={styles.cardText}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>
            TMA-2 HD Wireless
          </Text>
          <Text style={{ fontSize: 15, color: '#555' }}>Good One</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>$350</Text>
        </View>
        <View style={styles.cardIcon}>
          <View style={styles.container}>
            <TouchableOpacity style={styles.pulsBtn}>
              <Octicons name="plus" color="white" size={20} />
            </TouchableOpacity>
            <Text style={styles.amount}>2</Text>
            <TouchableOpacity style={styles.minuBtn}>
              <Entypo name="minus" color="#000" size={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.line}></View>
      <View style={styles.checkContainer}>
        <View style={styles.fristline}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>Subtotal:</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>$203.99</Text>
        </View>
        <View style={styles.fristline}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>Delivery Fee:</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>$10.98</Text>
        </View>
        <View style={styles.fristline}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>Discount:</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>4%</Text>
        </View>
      </View>
      <View style={styles.line}></View>
      <View style={styles.checkContainer}>
        <View style={styles.fristline}>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>Total:</Text>
          <Text style={{ fontSize: 19, fontWeight: '500' }}>$213.99</Text>
        </View>
      </View>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable style={styles.btn}>
          <Text style={styles.btnText}>Check Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;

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

  cardContainer: {
    flexDirection: 'row',
    marginVertical: 20,
    justifyContent: 'center',
  },

  imageContainer: {
    height: 90,
    width: 90,
    backgroundColor: '#F6F6F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  image: {
    height: 80,
    width: 80,
  },

  cardText: {
    marginHorizontal: 10,
    gap: 9,
  },

  cardIcon: {
    justifyContent: 'flex-end',
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
    padding: 5,
    borderRadius: 50,
  },

  pulsBtn: {
    backgroundColor: 'black',
    borderRadius: 100,
    height: 25,
    width: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'black',
  },

  amount: {
    fontSize: 17,
    marginHorizontal: 8,
  },

  minuBtn: {
    borderRadius: 100,
    height: 25,
    width: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'black',
  },

  line: {
    borderBottomColor: 'black',
    borderWidth: 0.5,
    justifyContent: 'center',
    top: 5,
    borderRadius: 5,
  },

  checkContainer: {
    marginVertical: 20,
    gap: 10,
  },

  fristline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  btn: {
    paddingVertical: 15,
    backgroundColor: 'green',
    borderRadius: 30,
  },

  btnText: {
    fontSize: 17,
    color: 'white',
    textAlign: 'center',
  },
});
