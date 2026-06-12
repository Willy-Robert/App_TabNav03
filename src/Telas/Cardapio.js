import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

export default function Home() {
    return (
        <View style={estilos.homeContainer}>

            <View style={estilos.homeCard}>

                <Text style={estilos.titulo}>
                    Bella Cucina
                </Text>

                <Text style={estilos.subtitulo}>
                    Cardápio do Dia
                </Text>

                <Text style={estilos.texto}>
                    🍕 Pizza Margherita • 🍝 Massa ao Sugo • 🥗 Salada Caesar
                </Text>

                <Text style={estilos.destaque}>
                    Culinária Italiana Autêntica
                </Text>

            </View>

            <View style={estilos.rodape}>
                <Text style={estilos.textoRodape}>
                    Bella Cucina • Aberto das 11h às 23h
                </Text>
            </View>

        </View>
    );
}