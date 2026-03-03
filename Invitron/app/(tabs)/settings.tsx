import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function settings() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header} />
      <View style={styles.header1}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>About Invitron</Text>
        <Text style={styles.description}>
          Invitron is your personal design assistant for creating beautiful invitations and promotional materials. Whether you're celebrating a birthday, anniversary, graduation, or wedding, we help you design stunning announcements with ease.
        </Text>

        <Text style={styles.sectionTitle}>Features</Text>
        <Text style={styles.description}>
          • Choose from a variety of celebration types{'\n'}
          • Customize designs with your own images and text{'\n'}
          • Access professional templates{'\n'}
          • Share your creations instantly
        </Text>

        <Text style={styles.sectionTitle}>Version</Text>
        <Text style={styles.description}>Invitron v1.0.0</Text>

        <Text style={styles.sectionTitle}>Support</Text>
        <Text style={styles.description}>
          Need help? Contact our support team or visit our website for more information about using Invitron.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  header: {
    backgroundColor: '#ffffff',
    padding: 20,
  },

  header1: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
});
