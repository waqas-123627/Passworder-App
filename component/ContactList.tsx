import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { ScrollView } from 'react-native';
import { Image } from 'react-native';

export default function ContactList() {
  const conatact = [
    {
      name: 'waqas Ahmad',
      satuts: 'just a working boy',
      imageuri:
        'https://ca.slack-edge.com/T07UN3Y6EBB-U07TW6TQMN3-89c20294a030-512',
    },
    {
      name: 'waqas Ahmad',
      satuts: 'just a working boy',
      imageuri:
        'https://ca.slack-edge.com/T07UN3Y6EBB-U07TW6TQMN3-89c20294a030-512',
    },
    {
      name: 'waqas Ahmad',
      satuts: 'just a working boy',
      imageuri:
        'https://ca.slack-edge.com/T07UN3Y6EBB-U07TW6TQMN3-89c20294a030-512',
    },
  ];
  return (
    <View>
      <Text style={styles.headerText}>ContactList</Text>
      <ScrollView style={styles.container} scrollEnabled={false}>
        {conatact.map(({ name, satuts, imageuri }) => (
          <View style={styles.userCard}>
            <Image
              source={{
                uri: imageuri,
              }}
              style={styles.userImage}
            />
            <View>
              <Text style={styles.username}>{name}</Text>
              <Text style={styles.usersatuts}>{satuts}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerText: {
    fontSize: 22,
    fontWeight: '600',
    margin: 15,
  },
  container: {
    marginHorizontal: 16,
    marginBottom: 5,
  },
  userCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    backgroundColor: '#CBCBCB',
    padding: 10,
    borderRadius: 10,
  },
  userImage: {
    width: 60,
    height: 60,
    borderRadius: 60 / 2,
    marginRight: 14,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
  },
  usersatuts: {
    fontSize: 13,
  },
});
