import {
  StyleSheet,
  Text,
  View,
  Linking,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { Image } from 'react-native';

export default function ActionCard() {
  function openWebsite(websiteLink: string) {
    Linking.openURL(websiteLink);
  }
  return (
    <View>
      <Text style={styles.headingText}>Blog Cards</Text>
      <View style={[styles.card, styles.elevated]}>
        <View style={styles.headingContainer}>
          <Text style={styles.headerText}>What's new in javasript 22</Text>
        </View>
        <Image
          source={{
            uri: 'https://www.shutterstock.com/image-photo/awesome-pic-natureza-600nw-2408133899.jpg',
          }}
          style={styles.cardImage}
        />
        <View style={styles.bodycard}>
          <Text numberOfLines={3}>
            JavaScript is a scripting or programming language that allows you to
            implement complex features on web pages every time a web page does
            more
          </Text>
        </View>
        <View style={styles.footercard}>
          <TouchableOpacity
            onPress={() => openWebsite('https://www.w3schools.com/js/')}
          >
            <Text style={styles.socaillinks}>Read More</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headingText: {
    fontSize: 22,
    fontWeight: '600',
    margin: 15,
  },
  card: {
    width: 370,
    height: 350,
    borderRadius: 10,
    marginTop: 15,
    marginLeft: 15,
    marginBottom: 20,
  },
  elevated: {
    backgroundColor: '#D2C1B6',
    elevation: 3,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#456882',
  },
  headingContainer: {
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 17,
    fontWeight: '600',
  },
  cardImage: {
    height: 190,
    borderRadius: 3,
  },
  bodycard: {
    padding: 10,
  },
  footercard: {
    paddingLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socaillinks: {
    fontSize: 16,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 7,
  },
});
