import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';
import FinnhubService from '../services/FinnhubService';

const { width } = Dimensions.get('window');

const TIME_FRAMES = [
  { label: '1D', resolution: '1', days: 1 },
  { label: '1W', resolution: '60', days: 7 },
  { label: '1M', resolution: 'D', days: 30 },
  { label: '3M', resolution: 'D', days: 90 },
  { label: '6M', resolution: 'D', days: 180 },
  { label: '1Y', resolution: 'D', days: 365 },
  { label: '5Y', resolution: 'M', days: 1825 },
];

export default function StockDetailScreen({ route, navigation }) {
  const { symbol = 'AMZN' } = route.params || {};
  const [loading, setLoading] = useState(true);
  const [quote, setQuote] = useState(null);
  const [chartData, setChartData] = useState({ labels: [], datasets: [{ data: [] }] });
  const [activeTimeFrame, setActiveTimeFrame] = useState('1W');

  useEffect(() => {
    fetchStockData();
  }, [symbol]);

  useEffect(() => {
    fetchChartData(activeTimeFrame);
  }, [activeTimeFrame, symbol]);

  const fetchStockData = async () => {
    try {
      setLoading(true);
      const data = await FinnhubService.getQuote(symbol);
      setQuote(data);
    } catch (error) {
      console.error('Error fetching stock data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchChartData = async (timeFrameLabel) => {
    try {
      const tf = TIME_FRAMES.find(t => t.label === timeFrameLabel);
      const to = Math.floor(Date.now() / 1000);
      const from = to - tf.days * 24 * 60 * 60;

      const data = await FinnhubService.getCandles(symbol, tf.resolution, from, to);

      if (data.s === 'ok') {
        const closePrices = data.c;
        const sampledData = sampleData(closePrices, 10);

        setChartData({
          labels: generateLabels(closePrices.length),
          datasets: [{ data: sampledData }],
        });
      }
    } catch (error) {
      console.error('Error fetching chart data:', error);
    }
  };

  const sampleData = (data, points) => {
    if (!data || data.length === 0) return [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (data.length <= points) {
      const padded = [...data];
      while (padded.length < points) padded.push(data[data.length - 1]);
      return padded.slice(0, points);
    }
    const step = Math.floor(data.length / points);
    const sampled = [];
    for (let i = 0; i < data.length && sampled.length < points; i += step) {
      sampled.push(data[i]);
    }
    return sampled;
  };

  const generateLabels = (count) => {
    return Array.from({ length: 10 }, (_, i) => `${i + 1}`);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  const isPositive = quote?.dp >= 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <ArrowLeft color="#fff" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Portfolio detail</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Company Info */}
        <View style={styles.companySection}>
          <Image
            source={{ uri: FinnhubService.getCompanyLogo(symbol) }}
            style={styles.logo}
          />
          <View>
            <Text style={styles.companyName}>{symbol}</Text>
            <Text style={styles.companySubName}>
              {symbol === 'AMZN' ? 'Amazon Inc.' :
             symbol === 'AAPL' ? 'Apple Inc.' :
             symbol === 'MSFT' ? 'Microsoft Corp.' :
             symbol === 'GLD' ? 'SPDR Gold Shares' :
             'Company Inc.'}
            </Text>
          </View>
        </View>

        {/* Price Section */}
        <View style={styles.priceSection}>
          <View style={styles.priceRow}>
            <Text style={styles.currentPrice}>${quote?.c?.toFixed(2) || '0.00'}</Text>
            <View style={[styles.changeBadge, { backgroundColor: isPositive ? '#065f46' : '#7f1d1d' }]}>
              <Text style={styles.changeText}>
                {isPositive ? '+' : ''}{quote?.dp?.toFixed(2) || '0.00'}%
              </Text>
            </View>
            <Text style={styles.timeText}>Today</Text>
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartContainer}>
          {chartData.datasets[0].data.length > 0 ? (
            <LineChart
              data={chartData}
              width={width - 40}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chartStyle}
            />
          ) : (
            <View style={[styles.chartStyle, { height: 220, justifyContent: 'center', alignItems: 'center' }]}>
              <Text style={{ color: '#fff' }}>Loading chart...</Text>
            </View>
          )}

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.timeFrameScroll}>
            {TIME_FRAMES.map((tf) => (
              <TouchableOpacity
                key={tf.label}
                onPress={() => setActiveTimeFrame(tf.label)}
                style={[styles.timeFrameBtn, activeTimeFrame === tf.label && styles.activeTimeFrameBtn]}
              >
                <Text style={[styles.timeFrameText, activeTimeFrame === tf.label && styles.activeTimeFrameText]}>
                  {tf.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Trading Card */}
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.tradingCard}
        >
          <Text style={styles.tradingTitle}>Today's Trading</Text>

          <View style={styles.tradingRow}>
            <Text style={styles.tradingLabel}>Previous Close</Text>
            <Text style={styles.tradingValue}>${quote?.pc?.toFixed(2) || '0.00'}</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.buyBtn}>
              <Text style={styles.buyBtnText}>BUY</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sellBtn}>
              <Text style={styles.sellBtnText}>SELL</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const chartConfig = {
  backgroundColor: '#000',
  backgroundGradientFrom: '#000',
  backgroundGradientTo: '#000',
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  style: {
    borderRadius: 16
  },
  propsForDots: {
    r: '3',
    strokeWidth: '2',
    stroke: '#22c55e'
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  backBtn: {
    padding: 8,
    borderRadius: 12,
  },
  companySection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    marginRight: 15,
  },
  companyName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },
  companySubName: {
    color: '#64748b',
    fontSize: 14,
  },
  priceSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  currentPrice: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
  },
  changeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  changeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  timeText: {
    color: '#64748b',
    fontSize: 16,
    marginLeft: 10,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  chartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },
  timeFrameScroll: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  timeFrameBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#1e293b',
  },
  activeTimeFrameBtn: {
    backgroundColor: '#22c55e',
  },
  timeFrameText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  activeTimeFrameText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  tradingCard: {
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tradingTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  tradingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  tradingLabel: {
    color: '#94a3b8',
    fontSize: 16,
  },
  tradingValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 15,
  },
  buyBtn: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  buyBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
  sellBtn: {
    backgroundColor: '#1e293b',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  sellBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
