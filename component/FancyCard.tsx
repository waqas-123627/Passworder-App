import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Image } from 'react-native';

export default function FancyCard() {
  return (
    <View>
      <Text style={styles.headingText}>Tranding places</Text>
      <View style={[styles.cards, styles.cardElevated]}>
        <Image
          source={{
            uri: 'https://www.hoteldel.com/wp-content/uploads/2021/01/hotel-del-coronado-views-suite-K1TOS1-K1TOJ1-1600x900-1.jpg',
          }}
          style={styles.cardImage}
        />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>Blue Horizon Resort</Text>
          <Text style={styles.cardLable}>Maldives, Beachside Road</Text>
          <Text style={styles.cardDis}>
            Experience the ultimate seaside luxury with crystal-clear waters,
            private villas, and world-class dining perfect for your next
            getaway!
          </Text>
          <Text style={styles.cardFooter}>Okay</Text>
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
  cards: {
    width: 370,
    height: 340,
    borderRadius: 10,
    marginVertical: 15,
    marginHorizontal: 15,
  },
  cardElevated: {
    backgroundColor: '#FFBBE1',
    elevation: 3,
    shadowOffset: {
      width: 1,
      height: 1,
    },
  },
  cardImage: {
    height: 160,
    marginBottom: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  cardBody: {
    flex: 1,
    flexGrow: 1,
    paddingHorizontal: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
  },
  cardLable: {
    fontSize: 18,
    marginTop: 7,
  },
  cardDis: {
    fontSize: 15,
    marginTop: 10,
  },
  cardFooter: {
    marginTop: 8,
  },
});
