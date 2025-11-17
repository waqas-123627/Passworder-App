import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserList } from './redux/action';

const UserList = () => {
  const dispatch = useDispatch();
  const userList = useSelector(state => state.reducer);

  useEffect(() => {
    dispatch(getUserList());
  }, []);

  return (
    <ScrollView style={styles.main}>
      {userList.length
        ? userList.map(item => (
            <Text style={styles.text}>{item.firstName}</Text>
          ))
        : null}
    </ScrollView>
  );
};

export default UserList;

const styles = StyleSheet.create({
  main: {
    paddingHorizontal: 20,
  },

  text: {
    fontSize: 17,
    marginBottom: 7,
    paddingBottom: 20,
  },
});
