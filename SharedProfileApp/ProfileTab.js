
import React, {
  useContext,
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { AppContext } from './AppContext';

export default function ProfileTab() {

  const {
    userName,
    userStatus,
    userCourse,
    isSaving,
    updateProfile,
  } = useContext(AppContext);

  const [name, setName] = useState(userName);
  const [status, setStatus] = useState(userStatus);
  const [course, setCourse] = useState(userCourse);

  useEffect(() => {
    if (!isSaving) {
      setName(userName);
      setStatus(userStatus);
      setCourse(userCourse);
    }
  }, [userName, userStatus, userCourse, isSaving]);

  const handleUpdate = () => {
    if (
      name.trim() === '' ||
      status.trim() === '' ||
      course.trim() === ''
    ) {
      return;
    }

    updateProfile(
      name.trim(),
      status.trim(),
      course.trim()
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Edit Your Profile
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Full Name
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>
          Student Status
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your status"
          value={status}
          onChangeText={setStatus}
        />

        <Text style={styles.label}>
          Course
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your course"
          value={course}
          onChangeText={setCourse}
        />

        <TouchableOpacity
          style={[
            styles.button,
            isSaving && styles.disabledButton,
          ]}
          onPress={handleUpdate}
          disabled={isSaving}
        >
          <Text style={styles.buttonText}>
            {isSaving ? 'Saving...' : 'Update Profile'}
          </Text>
        </TouchableOpacity>

        {isSaving && (
          <Text style={styles.savingText}>
            Please wait, updating your profile...
          </Text>
        )}

      </View>

      <Text style={styles.footer}>
        This is a shared profile app. Any changes made in the Profile tab will be reflected in the Home tab.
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
    padding: 22,
    borderRadius: 18,
    elevation: 4,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#F8FAFC',
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  disabledButton: {
    backgroundColor: '#94A3B8',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  savingText: {
    color: '#D97706',
    textAlign: 'center',
    marginTop: 15,
  },

  footer: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 13,
  },
});
