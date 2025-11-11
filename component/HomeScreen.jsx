import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Image } from 'react-native';
import { TextInput } from 'react-native';
import Seacrh from 'react-native-vector-icons/AntDesign';
import Arrow from 'react-native-vector-icons/AntDesign';
import { ScrollView } from 'react-native';
import { useState } from 'react';

const App = () => {
  const [activeCategroy, setactiveCategroy] = useState('HeadPhone');

  return (
    <SafeAreaView style={styles.home}>
      <View style={styles.headerContainer}>
        <AntDesign name="bars" color="#000" size={24} />
        <View style={styles.logo}>
          <Image style={styles.image} source={require('../Image/logo.png')} />
          <Text style={styles.logoText}>Audio</Text>
        </View>
        <Image
          style={styles.profileImage}
          source={require('../Image/profile.png')}
        />
      </View>
      <View style={styles.headerText}>
        <Text style={{ fontSize: 16 }}>Hi, Andrea</Text>
        <Text style={{ fontSize: 28, fontWeight: '600' }}>
          What are you looking for today?
        </Text>
      </View>
      <View style={styles.searchBar}>
        <Seacrh name="search1" color="#555" size={24} />
        <TextInput placeholder="Search headphone" style={styles.searchInput} />
      </View>
      <View style={styles.belowPart}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 15 }}
        >
          {[
            'HeadPhone',
            'HeadBand',
            'Earpads',
            'Wireless',
            'Speakers',
            'Earbuds',
            'Accessories',
            'Gaming Headsets',
          ].map(categroy => (
            <Pressable
              key={categroy}
              onPress={() => setactiveCategroy(categroy)}
              style={[
                styles.categoryButton,
                activeCategroy === categroy && styles.activeCategroy,
              ]}
            >
              <Text
                style={{
                  color: activeCategroy === categroy ? 'white' : '#555',
                }}
              >
                {categroy}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.cardContainer}>
          <View style={styles.card1Side}>
            <Text style={{ fontSize: 25, fontWeight: '600', lineHeight: 32 }}>
              TMA-2{'\n'}Modular{'\n'}Headphone
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: 15,
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '500', color: 'green' }}>
                Shop now
              </Text>
              <Arrow name="arrowright" color="green" size={22} />
            </View>
          </View>
          <Image
            style={{ height: 160, width: 160 }}
            source={require('../Image/Cards.png')}
          />
        </View>
        <View style={styles.textTopbar}>
          <Text style={{ fontSize: 16, fontWeight: '500' }}>
            Featured Products
          </Text>
          <Text style={{ fontSize: 15, color: '#555' }}>See All</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 15 }}>
          <View style={styles.cardsContainer}>
            <Image
              style={styles.imageCard}
              source={require('../Image/Cards.png')}
            />
            <View>
              <Text style={{ fontSize: 16, marginRight: 20 }}>
                TMA-2 HD Wireless
              </Text>
              <Text style={{ fontSize: 15, fontWeight: '500' }}>USD 350</Text>
            </View>
          </View>
          <View style={styles.cardsContainer}>
            <Image
              style={styles.imageCard}
              source={require('../Image/Cards.png')}
            />
            <View>
              <Text style={{ fontSize: 16, marginRight: 20 }}>
                TMA-2 HD Wireless
              </Text>
              <Text style={{ fontSize: 15, fontWeight: '500' }}>USD 350</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  home: {
    flex: 1,
    backgroundColor: 'white',
  },

  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  logo: {
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    height: 24,
    width: 24,
  },

  profileImage: {
    height: 40,
    width: 40,
  },

  logoText: {
    fontSize: 19,
    fontWeight: '600',
  },

  headerText: {
    marginHorizontal: 20,
    marginVertical: 20,
  },

  searchBar: {
    flexDirection: 'row',
    marginHorizontal: 20,
    alignItems: 'center',
    borderColor: '#555',
    borderWidth: 1,
    height: 50,
    paddingHorizontal: 12,
    borderRadius: 15,
  },

  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  belowPart: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#F6F6F6',
    paddingHorizontal: 20,
    borderRadius: 15,
  },

  cardContainer: {
    marginTop: 20,
    backgroundColor: 'white',
    height: 200,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  card1Side: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 15,
  },

  textTopbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    alignItems: 'center',
  },

  cardsContainer: {
    borderRadius: 10,
    marginTop: 15,
    backgroundColor: 'white',
    height: 215,
    width: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageCard: {
    height: 135,
    width: 135,
  },

  categoryButton: {
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 10,
    elevation: 1,
    paddingVertical: 10,
  },

  activeCategroy: {
    backgroundColor: 'green',
  },
});
