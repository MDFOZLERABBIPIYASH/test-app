import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell } from 'lucide-react-native';
import { COLORS } from '../styles/colors';
import InvestingCard from '../components/InvestingCard';
import MarketCard from '../components/MarketCard';
import DataService from '../services/DataService';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 40; // Account for paddingHorizontal: 20 on both sides

export default function HomeScreen({ navigation }) {
  const [activeBanner, setActiveBanner] = useState(0);
  const user = DataService.getUser();
  const investingOptions = DataService.getInvestmentOptions();
  const marketIndices = DataService.getMarketIndices();
  const banners = DataService.getPromoBanners();

  const handleScroll = (event) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffset / BANNER_WIDTH);
    setActiveBanner(currentIndex);
  };

  const handleInvestingPress = (symbol) => {
    navigation.navigate('StockDetail', { symbol });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: user.profilePic }}
              style={styles.profilePic}
            />
            <View>
              <Text style={styles.greetingText}>Hi {user.name},</Text>
              <Text style={styles.welcomeText}>Welcome to Small Capital Canada</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Bell color={COLORS.textMain} size={24} />
          </TouchableOpacity>
        </View>

        {/* Get Started Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Get Started Investing</Text>
          <TouchableOpacity onPress={() => navigation.navigate('StockDetail', { symbol: investingOptions[0]?.symbol || 'AMZN' })}>
            <Text style={styles.seeAll}>SEE ALL</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.investingScroll}
        >
          {investingOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleInvestingPress(option.symbol)}
            >
              <InvestingCard
                title={option.title}
                description={option.description}
                colors={option.colors}
                Icon={option.Icon}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Promo Banner Carousel */}
        <View style={styles.bannerContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScroll}
            scrollEventThrottle={16}
          >
            {banners.map((banner, index) => (
              <LinearGradient
                colors={['#ffffff', '#f0f4ff']}
                style={[styles.banner, { width: BANNER_WIDTH }]}
              >
                <View style={styles.bannerContent}>
                  <View style={styles.bannerTextContainer}>
                    <Text style={styles.bannerTitle}>{banner.title}</Text>
                    <Text style={styles.bannerBtnText}>{banner.buttonText}</Text>
                  </View>
                  <Image
                    source={{ uri: banner.image }}
                    style={styles.bannerImg}
                  />
                </View>
              </LinearGradient>
            ))}
          </ScrollView>

          <View style={styles.pagination}>
            {banners.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, activeBanner === index ? styles.activeDot : null]}
              />
            ))}
          </View>
        </View>

        {/* Most Viewed Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Most Viewed</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>SEE ALL</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.marketScroll}
        >
          {marketIndices.map((indexItem, index) => (
            <MarketCard
              key={index}
              name={indexItem.name}
              value={indexItem.value}
              change={indexItem.change}
              isPositive={indexItem.isPositive}
              sparklineColor={indexItem.sparklineColor}
            />
          ))}
        </ScrollView>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 25,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  greetingText: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textMain,
  },
  welcomeText: {
    fontSize: 14,
    color: COLORS.textSub,
  },
  notificationBtn: {
    padding: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textMain,
  },
  seeAll: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  investingScroll: {
    paddingLeft: 20,
    paddingRight: 10,
    marginBottom: 25,
  },
  bannerContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  banner: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  bannerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textMain,
    marginBottom: 15,
  },
  bannerBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
  },
  bannerImg: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#cbd5e1',
    marginHorizontal: 3,
  },
  activeDot: {
    backgroundColor: COLORS.primary,
    width: 12,
  },
  marketScroll: {
    paddingLeft: 20,
    paddingRight: 10,
  },
});
