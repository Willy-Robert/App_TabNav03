import React from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { estilos } from '../styleSheet/estilos';

const contactItems = [
  { id: '1', title: 'Celular', value: '(41) 99999-9999', action: 'tel:41999999999' },
  { id: '2', title: 'Email', value: 'willyrobert@gmail.com', action: 'willyrobert@gmail.com' },
  { id: '6', title: 'Localidade', value: 'Curitiba - PR', action: '' },
];

export default function ContatoScreen() {
  return (
    <SafeAreaView style={estilos.container}>
      <ScrollView style={estilos.body} contentContainerStyle={estilos.bodyContent}>
        <View style={estilos.profileSection}>
          <Text style={estilos.mainTitle}>Willy Robert Viana</Text>
        </View>

        <View style={estilos.card}>
          <Text style={estilos.contactCardTitle}>Informações de Contato</Text>
          <Text style={estilos.contactInfoText}>
            {contactItems.map((c) => `${c.title}: ${c.value}`).join('\n')}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}