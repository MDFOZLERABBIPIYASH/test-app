import React, { View } from 'react';
import { StyleSheet, Text, View as RNView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../styles/colors';

const InvestingCard = ({ title, description, colors, Icon }) => (
  <RNView style={styles.investCardContainer}>
    <LinearGradient colors={colors} style={styles.investCard}>
      <RNView style={styles.iconCircle}>
        <Icon color="white" size={24} />
      </RNView>
      <Text style={styles.investCardTitle}>{title}</Text>
      <Text style={styles.investCardDesc}>{description}</Text>
    </LinearGradient>
  </RNView>
);

const styles = StyleSheet.create({
  investCardContainer: {
    marginRight: 15,
  },
  investCard: {
    width: 160,
    height: 180,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  investCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    marginTop: 10,
  },
  investCardDesc: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 16,
  },
});

export default InvestingCard;
