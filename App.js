import React from 'react';
import { View, Text } from 'react-native';

const APP_IMAGE_05 = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#050505', justifyContent: 'center', padding: 25 }}>
    
      <View style={{ marginBottom: 50, borderLeftWidth: 4, borderLeftColor: '#00FF41', paddingLeft: 15 }}>
        <Text style={{ color: '#00FF41', fontSize: 14, fontWeight: '900', letterSpacing: 3 }}>
          SYSTEM.ROOT
        </Text>
        <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' }}>
          DESENVOLVEDORES 
        </Text>
        <Text style={{ color: '#444', fontSize: 12, marginTop: 5 }}>
          ID: 2026_DEV_UNIT
        </Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 15 }}>
        <View style={{ 
          flex: 1, 
          backgroundColor: '#111', 
          padding: 20, 
          borderRadius: 2, 
          borderWidth: 1, 
          borderColor: '#222' 
        }}>
          <View style={{ width: 10, height: 10, backgroundColor: '#00FF41', marginBottom: 15 }} />
          <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 18 }}>PEDRO</Text>
          <Text style={{ color: '#00FF41', fontSize: 10, marginTop: 4, fontWeight: 'bold' }}>
            CORE DEVELOPER
          </Text>
        </View>
        <View style={{ 
          flex: 1, 
          backgroundColor: '#111', 
          padding: 20, 
          borderRadius: 2, 
          borderWidth: 1, 
          borderColor: '#222' 
        }}>
          <View style={{ width: 10, height: 10, backgroundColor: '#00FF41', marginBottom: 15 }} />
          <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 18 }}>JOÃO</Text>
          <Text style={{ color: '#00FF41', fontSize: 10, marginTop: 4, fontWeight: 'bold' }}>
            CORE DEVELOPER
          </Text>
        </View>

      </View>
      <View style={{ marginTop: 60 }}>
        <View style={{ height: 1, backgroundColor: '#222', marginBottom: 20 }} />
        <Text style={{ color: '#666', fontSize: 11, textAlign: 'center', lineHeight: 18 }}>
          Este módulo faz parte do ecossistema de desenvolvimento de software{"\n"}
          focado em processamento de dados e interfaces mobile.
        </Text>
      </View>

    </View>
  );
};

export default APP_IMAGE_05;