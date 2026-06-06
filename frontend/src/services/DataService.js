import { User } from '../models/User';
import { InvestmentOption } from '../models/InvestmentOption';
import { MarketIndex } from '../models/MarketIndex';
import { PromoBanner } from '../models/PromoBanner';
import { COLORS } from '../styles/colors';
import { PieChart, TrendingUp, Coins } from 'lucide-react-native';

class DataService {
  getUser() {
    return new User('Kavita', 'https://i.pravatar.cc/150?u=kavita');
  }

  getInvestmentOptions() {
    return [
      new InvestmentOption('Mutual Funds', 'Zero commission Direct mutual funds', COLORS.blueGradient, PieChart, 'VTSAX'),
      new InvestmentOption('Stocks', 'Free for Delivery, Max Rs10 for intraday', COLORS.greenGradient, TrendingUp, 'AMZN'),
      new InvestmentOption('Gold', '24 Carat pure gold at Low Price', COLORS.goldGradient, Coins, 'GLD'),
      new InvestmentOption('Lal Card', 'lal sona at Low Price', COLORS.dangerGradient, Coins, 'LAL'),
    ];
  }

  getMarketIndices() {
    return [
      new MarketIndex('Nifty', '12,589.50', '16.58 (-0.12%)', false, COLORS.danger),
      new MarketIndex('Sensex', '58,569.58', '45.54 (+0.08%)', true, COLORS.success),
      new MarketIndex('India Vix', '18.4589', '02.59 (+0.59%)', false, COLORS.danger),
    ];
  }

  getPromoBanners() {
    return [
      new PromoBanner('Nippo India Delivered\nFund NFO', 'https://cdn-icons-png.flaticon.com/512/2488/2488749.png', 'INVEST NOW'),
      new PromoBanner('Smart Savings Plan\nGrow your wealth', 'https://cdn-icons-png.flaticon.com/512/2488/2488749.png', 'LEARN MORE'),
      new PromoBanner('Gold Investment\nSecure your future', 'https://cdn-icons-png.flaticon.com/512/2488/2488749.png', 'START NOW'),
    ];
  }
}

export default new DataService();
