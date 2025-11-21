import { StyleSheet, Image, FlatList, Alert, TouchableOpacity, SafeAreaView, Text, View } from 'react-native';
import Popup from '@/components/popup';
import { useState } from 'react';


export default function TabThreeScreen() {
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

    const showPopup = () => {
    setIsModalVisible(true);
  };

  const closePopup = () => {
    setIsModalVisible(false);
  };


  return (
    <View style={[styles.container, {backgroundColor:'#041729ff'}]}>
      <TouchableOpacity style={styles.button} onPress={showPopup}>
        <Text style={styles.buttonText}>Pick an image from the camera roll</Text>
      </TouchableOpacity>

    <Popup isVisible={isModalVisible} onClose={closePopup}>
      <Text style={{ color: '#FFA726', fontSize: 20 }}> Service is not yet available</Text>
    </Popup>
    </View>
    
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FFA726'
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  button: {
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#875cc0ff',
    shadowColor: '#875cc0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
