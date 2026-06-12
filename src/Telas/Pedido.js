import React from 'react';
import { View, Text, SafeAreaView, ScrollView, Image } from 'react-native';
import { estilos } from '../styleSheet/estilos';

const entradasItems = [
  {
    id: '1',
    title: 'Bruschetta Clássica',
    subtitle: 'Pão italiano grelhado com tomate, manjericão e azeite',
    date: 'R$ 22,90',
  },
];

const pratosPrincipaisItems = [
  {
    id: '1',
    title: 'Pizza Margherita',
    subtitle: 'Molho de tomate, mussarela e manjericão fresco',
    date: 'R$ 49,90',
  },
  {
    id: '2',
    title: 'Risoto de Cogumelos',
    subtitle: 'Arroz arbóreo, mix de cogumelos e parmesão',
    date: 'R$ 55,90',
  },
];

const bebidasItems = [
  {
    id: '1',
    title: 'Limonada Siciliana',
    subtitle: 'Limão siciliano, água com gás e hortelã',
    date: 'R$ 14,90',
  },
];

const sobremesasItems = [
  {
    id: '1',
    title: 'Tiramisù',
    subtitle: 'Receita tradicional italiana com mascarpone e café',
    date: 'R$ 28,90',
  },
];

export default function PortfolioScreen() {
  const renderSection = (title, items) => (
    <>
      <Text style={estilos.sectionTitle}>{title}</Text>

      {items.map((item) => (
        <View key={item.id} style={estilos.card}>
          <Text style={estilos.cardTitle}>{item.title}</Text>

          {item.subtitle && (
            <Text style={estilos.cardText}>- {item.subtitle}</Text>
          )}

          {item.date && (
            <Text style={estilos.cardText}>- {item.date}</Text>
          )}
        </View>
      ))}
    </>
  );

  return (
    <SafeAreaView style={estilos.container}>
      <ScrollView
        style={estilos.body}
        contentContainerStyle={estilos.bodyContent}
      >
        <View style={estilos.profileSection}>
          <View style={estilos.avatarWrap}>
            <Image
              source={require('./pedido.png')}
              style={estilos.avatar}
            />
          </View>

          <Text style={estilos.mainTitle}>Meu Pedido</Text>
        </View>

        {renderSection('Entradas', entradasItems)}

        {renderSection('Pratos Principais', pratosPrincipaisItems)}

        {renderSection('Bebidas', bebidasItems)}

        {renderSection('Sobremesas', sobremesasItems)}
      </ScrollView>
    </SafeAreaView>
  );
}