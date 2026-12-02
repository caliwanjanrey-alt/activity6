
import React, { useContext } from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { AppContext } from './AppContext';

export default function HomeTab() {
  const {
    userName,
    userStatus,
    userCourse,
    isSaving,
  } = useContext(AppContext);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Welcome to My Dashboard!
      </Text>

      <View style={styles.card}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {userName.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.name}>
          {userName}
        </Text>

        <Text style={styles.status}>
          {userStatus}
        </Text>

        <Text style={styles.course}>
          {userCourse}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.infoTitle}>
          Shared Profile Information
        </Text>

        {isSaving ? (
          <Text style={styles.saving}>
            Saving profile...
          </Text>
        ) : (
          <Text style={styles.message}>
            Your profile information is up to date!
          </Text>
        )}

      </View>

      <Text style={styles.footer}>
        This is a shared profile app. Any changes made in the Profile tab will be reflected here.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 4,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  avatarText: {
    fontSize: 35,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  status: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 5,
  },

  course: {
    fontSize: 16,
    color: '#475569',
    marginTop: 8,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    width: '100%',
    marginVertical: 20,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  saving: {
    color: '#D97706',
    marginTop: 12,
    fontWeight: 'bold',
  },

  message: {
    color: '#16A34A',
    marginTop: 12,
    textAlign: 'center',
  },

  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 25,
    fontSize: 13,
  },
});
