// App.tsx
import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { AuthProvider } from "./src/context/AuthContext";
import AppNavigator from "./src/navigation/AppNavigator";
import SplashScreen from "./src/screens/SplashScreen";
import './global.css';


const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // ⏱️ Tiempo que se muestra la splash (puedes cambiar 2000 a 3000, etc.)
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    // Mientras showSplash sea true, solo mostramos la pantalla de presentación
    return <SplashScreen />;
  }

  // Después de la splash, se monta todo el flujo normal (login, conductor, admin, etc.)
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </>
  );
};

export default App;
