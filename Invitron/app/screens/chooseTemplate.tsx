import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View, TouchableOpacity, Image } from 'react-native';


export default function ChooseTemplate() {
  const params = useLocalSearchParams<{ type?: string | string[] }>();
  const rawType = params.type;
  const type = Array.isArray(rawType) ? rawType[0] : (rawType ?? 'Event');

  return (
    <ScrollView stickyHeaderIndices={[0]}>
      <View style={styles.container}>
        <View >
          <View style={styles.header} />
          <Text style={styles.title}>Choose template for:</Text>
          <Text style={styles.type}>{type}</Text>
        </View>

        <View style={styles.searchIconContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search templates..."
          />

          <Ionicons name="bookmark-outline" size={25} color="#6b0679" style={styles.favIcon} />
        </View>
      </View>

      <View style={styles.itemContainer}>
        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday2.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday3.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday4.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/new.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday3.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require('../../assets/images/templates/birthday2.png')} style={styles.itemImage} />
          <Text style={styles.itemText}>Birthday Template</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  header: {
    marginVertical: 30,
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    color: '#6b0679',
    marginBottom: 2,
    fontWeight: 'bold',
  },

  type: {
    fontSize: 28,
    fontWeight: '700',
    color: '#d609d6',
  },

  itemContainer: {
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: '#f0e5f798',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  itemImage: {
    width: 150,
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },

  itemText: {
    fontWeight: 'bold',
    color: '#6b0679',
    marginBottom: 20,
    textAlign: 'center',
  },

  searchIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  searchInput: {
    backgroundColor: '#f0e5f7a8',
    borderWidth: 1,
    borderColor: '#6b0679',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginTop: 20,
    width: '80%',
  },

  favIcon: {

  }
});
