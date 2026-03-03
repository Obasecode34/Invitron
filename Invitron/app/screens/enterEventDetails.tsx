import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, } from 'react-native';

export default function EnterEventDetails() {
  const params = useLocalSearchParams<{ type?: string | string[] }>();
  const rawType = params.type;
  const type = Array.isArray(rawType) ? rawType[0] : (rawType ?? 'Event');

  const [title, setTitle] = React.useState('');
  const [name, setName] = React.useState('');
  const [date, setDate] = React.useState('');
  const [time, setTime] = React.useState('');
  const [venue, setVenue] = React.useState('');
  const [adMessage, setAdMessage] = React.useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header} /> 
      <Text style={styles.title}>Enter details for:</Text>
      <Text style={styles.type}>{type}</Text>

      <View style={styles.form}>
        <View>
          <Text style={styles.label}>{type} Title</Text>
          <TextInput
          placeholder={`e.g. ${type} title`}
            placeholderTextColor="#6c067950"
            value={title}
            onChangeText={setTitle}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>Name (s)</Text>
          <TextInput
            placeholder="Who is the star?"
            placeholderTextColor="#6c067950"
            value={name}
            onChangeText={setName}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>{type} Date</Text>
          <TextInput
            placeholder={`When is the ${type} happening?`}
            placeholderTextColor="#6c067950"
            value={date}
            onChangeText={setDate}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>{type} Time</Text>
          <TextInput
            placeholder={`What time is the ${type} happening?`}
            placeholderTextColor="#6c067950"
            value={time}
            onChangeText={setTime}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>{type} Venue</Text>
          <TextInput
            placeholder={`Where is the ${type} happening?`}
            placeholderTextColor="#6c067950"
            value={venue}
            onChangeText={setVenue}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>Additional Message for the {type}</Text>
          <TextInput
            placeholder={`Enter any special instructions for the ${type}`}
            placeholderTextColor="#6c067950"
            value={adMessage}
            onChangeText={setAdMessage}
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Save {type}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Download {type}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Share {type}</Text>
          </TouchableOpacity>
        </View>
     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  header: {
    margin: 24,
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

  form: {
    marginTop: 40,
    gap: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#6b0679',
  },
  input: {
    backgroundColor: '#f0e5f7a8',
    borderWidth: 1,
    borderColor: '#6b0679',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },

  buttonContainer: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#6b0679',
    padding: 12,
    borderRadius: 8,
    width: '30%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
