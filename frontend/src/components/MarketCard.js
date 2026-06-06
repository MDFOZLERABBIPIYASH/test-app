import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../styles/colors';

const MarketCard = ({ name, value, change, isPositive, sparklineColor }) => (
  <View style={styles.marketCard}>
    <Text style={styles.marketCardName}>{name}</Text>
    <Text style={styles.marketCardValue}>{value}</Text>
    <View style={styles.sparklinePlaceholder}>
      <View style={[styles.mockSparkline, { borderColor: sparklineColor }]} />
    </View>
    <Text style={[styles.marketCardChange, { color: isPositive ? COLORS.success : COLORS.danger }]}>
      {isPositive ? '↑' : '↓'} {change}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  marketCard: {
    backgroundColor: COLORS.white,
    width: 140,
    height: 160,
    borderRadius: 24,
    padding: 16,
    marginRight: 15,
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  marketCardName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textMain,
  },
  marketCardValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textMain,
    marginVertical: 4,
  },
  sparklinePlaceholder: {
    height: 30,
    marginVertical: 10,
  },
  mockSparkline: {
    width: '100%',
    height: 2,
    borderBottomWidth: 2,
    borderRadius: 2,
  },
  marketCardChange: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default MarketCard;
