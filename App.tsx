import React, { useRef } from 'react';
import { SafeAreaView } from 'react-native';
import { WebView } from 'react-native-webview';

const HOME = "https://en.wikipedia.org/wiki/Main_Page";

export default function App() {
  const webref = useRef<WebView>(null);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        ref={webref}
        source={{ uri: HOME }}
      />
    </SafeAreaView>
  );
}
