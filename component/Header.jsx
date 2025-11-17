import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

const Header = () => {
  const cartData = useSelector(state => state.reducer);

  const [cartItems, setcartItems] = useState('0');

  useEffect(() => {
    setcartItems(cartData.length);
  }, [cartData]);

  return (
    <View style={styles.co}>
      <Text style={styles.text}>{cartItems}</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  co: {
    backgroundColor: '#555',
    borderRadius: 20,
  },
  text: {
    fontSize: 24,
    textAlign: 'right',
    padding: 10,
    color: 'white',
  },
});
