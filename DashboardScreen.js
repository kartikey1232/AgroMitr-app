import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../localization/LanguageContext';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }) {
  const { t } = useLanguage();

  const quickAccessItems = [
    {
      title: t('aiChatbot'),
      subtitle: t('instantFarmingAdvice'),
      icon: 'chatbubbles',
      screen: 'AI Assistant',
    },
    {
      title: t('discussionForum'),
      subtitle: t('connectWithFarmers'),
      icon: 'people',
      screen: 'Forum',
    },
    {
      title: t('mandiRates'),
      subtitle: t('latestMarketPrices'),
      icon: 'trending-up',
      screen: 'Mandi Rates',
    },
    {
      title: t('subsidyLoans'),
      subtitle: t('financialAssistance'),
      icon: 'card',
    },
    {
      title: t('equipmentRentals'),
      subtitle: t('rentFarmingEquipment'),
      icon: 'build',
    },
    {
      title: t('coldStorage'),
      subtitle: t('storageFacilities'),
      icon: 'snow',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appTitle}>{t('appName')}</Text>
            <Text style={styles.appSubtitle}>{t('letsGrowTogether')}</Text>
          </View>
        </View>

        {/* Weather Widget */}
        <View style={styles.weatherWidget}>
          <View style={styles.weatherLeft}>
            <Ionicons name="cloud" size={24} color="#4CAF50" />
            <Text style={styles.weatherTitle}>{t('todaysWeather')}</Text>
          </View>
          <View style={styles.weatherRight}>
            <Text style={styles.temperature}>24°C</Text>
            <Text style={styles.humidity}>65%</Text>
            <Text style={styles.condition}>{t('partlyCloudy')}</Text>
          </View>
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('quickAccess')}</Text>
          <View style={styles.quickAccessGrid}>
            {quickAccessItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickAccessCard}
                onPress={() => item.screen && navigation.navigate(item.screen)}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon} size={32} color="#666" />
                </View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('recentActivity')}</Text>
          <View style={styles.activityCard}>
            <Ionicons name="time" size={20} color="#666" />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Asked about wheat irrigation schedule</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  appSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  weatherWidget: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weatherLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  weatherRight: {
    alignItems: 'flex-end',
  },
  temperature: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  humidity: {
    fontSize: 14,
    color: '#666',
  },
  condition: {
    fontSize: 12,
    color: '#999',
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessCard: {
    width: (width - 60) / 2,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activityContent: {
    marginLeft: 12,
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
});