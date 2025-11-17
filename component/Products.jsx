import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from './redux/action';
import { useEffect, useState } from 'react';

const Products = props => {
  const item = props.item;

  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.reducer);
  const [isAdded, setisAdded] = useState(false);

  const handleAddToCart = item => {
    dispatch(addToCart(item));
  };

  const handleRemoveFromCart = item => {
    dispatch(removeFromCart(item.name));
  };

  useEffect(() => {
    let result = cartItems.filter(element => {
      return element.name === item.name;
    });
    if (result.length) {
      setisAdded(true);
    } else {
      setisAdded(false);
    }
  }, [cartItems]);

  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{ uri: item.image }} />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.color}>Color: {item.color}</Text>
        <Text style={styles.price}>Rs. {item.prices}</Text>
        {isAdded ? (
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => handleRemoveFromCart(item)}
          >
            <Text style={styles.text}>Remove To Cart</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => handleAddToCart(item)}
          >
            <Text style={styles.text}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Products;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 30,
    marginBottom: 15,
    elevation: 0.3,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 0.5 },
    padding: 10,
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },

  details: {
    width: '100%',
    marginTop: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  color: {
    fontSize: 15,
    color: '#555',
    marginTop: 4,
  },

  price: {
    fontSize: 16,
    color: '#3CB371',
    marginTop: 6,
    fontWeight: '600',
  },

  buttonContainer: {
    marginTop: 10,
    borderRadius: 10,
    backgroundColor: '#3CB371',
    padding: 10,
  },

  text: {
    fontSize: 16,
    textAlign: 'center',
    color: 'white',
  },
});
