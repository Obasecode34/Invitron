import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const router = useRouter();

  const goToDetails = (type: string) =>
    router.push({ pathname: '/screens/enterEventDetails', params: { type } });

  const goToTemplate = (type: string) =>
    router.push({ pathname: '/screens/chooseTemplate', params: { type } });

  return (
    <>
      <View style={styles.container}>
        <View style={styles.header} /> 

        <View style={styles.contentQuestion}>
          <Text style={styles.contentQuestionTitle}>What are you</Text>
          <Text style={styles.contentQuestionSubtitle}>celebrating?</Text>
        </View>

        <View style={styles.contentAnswer}>
          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Birthday')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Birthday</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Anniversary')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Anniversary</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Graduation')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Graduation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Wedding')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Wedding</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Dedication')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Dedication</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Church banner')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Church banner</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Product flyer')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Product flyer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contentAnswerItem} onPress={() => goToDetails('Social media')}>
            <Ionicons name="gift" size={32} color="purple" style={styles.contentAnswerItemIcon} />
            <Text style={styles.contentAnswerItemText}>Social media</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.template} onPress={() => goToTemplate('Template')}>
          <Text style={styles.templateText}>Choose Template</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(221, 15, 187, 0.1)',
  },

  header: {
    margin: 30,
    alignItems: 'center',
  },

  contentQuestion: {
    padding: 20,
  },

  contentQuestionTitle: {
    color: '#6b0679',
    fontSize: 30,
    fontWeight: 'bold',
  },

  contentQuestionSubtitle: {
    color: '#d609d6',
    fontSize: 26,
    fontWeight: 'bold',
  },

  contentAnswer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  contentAnswerItem: {
    width: '40%',
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentAnswerItemIcon: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#e490cf27',
    borderRadius: 30,
  },

  contentAnswerItemText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6b0679',
  },

  template: {
    backgroundColor: '#6b0679',
    padding: 15,
    borderRadius: 10,
    margin: 20,
  },
  templateText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});

