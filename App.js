import React, { useState } from 'react';
import WelcomeScreen from './WelcomeScreen';
import WelcomeScreen2 from './WelcomeScreen2';
import WelcomeScreen3 from './WelcomeScreen3';
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Welcome1');

  // ควบคุมหน้า Welcome 1-3
  if (currentScreen === 'Welcome1') return <WelcomeScreen onNext={() => setCurrentScreen('Welcome2')} />;
  if (currentScreen === 'Welcome2') return <WelcomeScreen2 onNext={() => setCurrentScreen('Welcome3')} onBack={() => setCurrentScreen('Welcome1')} />;
  if (currentScreen === 'Welcome3') return <WelcomeScreen3 onNext={() => setCurrentScreen('Home')} onBack={() => setCurrentScreen('Welcome2')} />;

  // 💡 เชื่อมโยงหน้า Profile และส่งคำสั่ง onBack เพื่อให้กดกลับมาหน้า Home ได้
  if (currentScreen === 'Profile') {
    return <ProfileScreen onBack={() => setCurrentScreen('Home')} />;
  }

  // 💡 ส่งคำสั่ง onGoToProfile ไปให้หน้า HomeScreen
  return <HomeScreen onGoToProfile={() => setCurrentScreen('Profile')} />;
}