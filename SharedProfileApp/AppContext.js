
import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export default function AppProvider({ children }) {
  const [userName, setUserName] = useState('');
const [userStatus, setUserStatus] = useState('');
const [userCourse, setUserCourse] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const updateProfile = (newName, newStatus, newCourse) => {
    setIsSaving(true);

    setTimeout(() => {
      setUserName(newName);
      setUserStatus(newStatus);
      setUserCourse(newCourse);
      setIsSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider
      value={{
        userName,
        userStatus,
        userCourse,
        isSaving,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
