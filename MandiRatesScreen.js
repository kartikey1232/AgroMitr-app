import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MandiRatesScreen() {
  const [searchText, setSearchText] = useState('');
  const [selectedState, setSelectedState] = useState('All States');

  const marketStats = [
    { label: 'Rising Prices', value: 5, color: '#4CAF50', icon: 'trending-up' },
    { label: 'Falling Prices', value: 3, color: '#f44336', icon: 'trending-down' },
    { label: 'Active Mandis', value: 25, color: '#2196F3', icon: 'location' },
    { label: 'Commodities', value: 8, color: '#FF9800', icon: 'stats-chart' },
  ];

  const crops = [
    {
      name: 'Wheat',
      variety: 'PBW-343',
      location: 'Ludhiana, Punjab',
      price: '₹2,100',
      change: '+2.4%',
      range: '₹2,080 - ₹2,125',
      updated: '2 hours ago',
      trend: 'up',
      icon: '🌾',
    },
    {
      name: 'Rice',
      variety: 'Basmati 1121',
      location: 'Karnal, Haryana',
      price: '₹4,275',
      change: '-0.6%',
      range: '₹4,200 - ₹4,350',
      updated: '1 hour ago',
      trend: 'down',
      icon: '🌾',
    },
    {
      name: 'Cotton',
      variety: 'Shankar-6',
      location: 'Akola, Maharashtra',
      price: '₹6,950',
      change: '+2.2%',
      range: '₹6,800 - ₹7,100',
      updated: '3 hours ago',
      trend: 'up',
      icon: '🌱',
    },
    {
      name: 'Onion',
      variety: 'Red Onion',
      location: 'Nashik, Maharashtra',
      price: '₹1,325',
      change: '-5.4%',
      range: '₹1,200 - ₹1,450',
      updated: '30 min ago',
      trend: 'down',
      icon: '🧅',
    },
  ];

  const priceAlerts = [
    {
      message: 'Wheat prices rising in Punjab',
      detail: 'Good time to sell - prices up 2.4% today',
      type: 'positive',
      action: 'Set Alert',
    },
    {
      message: 'Onion prices dropping in Maharashtra',
      detail: 'Consider holding inventory - prices down 5.4%',
      type: 'negative',
      action: 'Set Alert',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Mandi Rates</Text>
            <Text style={styles.subtitle}>Latest market prices from major mandis across India</Text>
          </View>
          <View style={styles.lastUpdated}>
            <Ionicons name="time" size={16} color="#666" />
            <Text style={styles.lastUpdatedText}>Last updated: 21/9/2025</Text>
          </View>
        </View>

        {/* Search and Filter */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search by crop or mandi..."
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <TouchableOpacity style={styles.filterDropdown}>
            <Text style={styles.filterText}>{selectedState}</Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Market Stats */}
        <View style={styles.statsContainer}>
          {marketStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon} size={20} color={stat.color} />
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Current Market Rates */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Market Rates</Text>
          {crops.map((crop, index) => (
            <View key={index} style={styles.cropCard}>
              <View style={styles.cropHeader}>
                <View style={styles.cropInfo}>
                  <Text style={styles.cropIcon}>{crop.icon}</Text>
                  <View>
                    <Text style={styles.cropName}>{crop.name}</Text>
                    <Text style={styles.cropVariety}>{crop.variety}</Text>
                    <View style={styles.locationContainer}>
                      <Ionicons name="location" size={12} color="#999" />
                      <Text style={styles.cropLocation}>{crop.location}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.priceSection}>
                  <Text style={styles.cropPrice}>{crop.price}</Text>
                  <View style={[
                    styles.changeContainer,
                    { backgroundColor: crop.trend === 'up' ? '#e8f5e8' : '#ffeaea' }
                  ]}>
                    <Text style={[
                      styles.changeText,
                      { color: crop.trend === 'up' ? '#4CAF50' : '#f44336' }
                    ]}>
                      {crop.change}
                    </Text>
                  </View>
                  <Text style={styles.priceRange}>Range: {crop.range}</Text>
                  <Text style={styles.updatedTime}>Updated {crop.updated}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Price Alerts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Alerts</Text>
          {priceAlerts.map((alert, index) => (
            <View key={index} style={[
              styles.alertCard,
              { backgroundColor: alert.type === 'positive' ? '#e8f5e8' : '#ffeaea' }
            ]}>
              <Ionicons 
                name={alert.type === 'positive' ? 'trending-up' : 'trending-down'} 
                size={20} 
                color={alert.type === 'positive' ? '#4CAF50' : '#f44336'} 
              />
              <View style={styles.alertContent}>
                <Text style={styles.alertMessage}>{alert.message}</Text>
                <Text style={styles.alertDetail}>{alert.detail}</Text>
              </View>
              <TouchableOpacity style={styles.alertButton}>
                <Text style={styles.alertButtonText}>{alert.action}</Text>
              </TouchableOpacity>
            </View>
          ))}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
    flex: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
  },
  filterDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 12,
    elevation: 1,
  },
  filterText: {
    fontSize: 14,
    color: '#333',
    marginRight: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    elevation: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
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
  cropCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cropInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  cropIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  cropName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cropVariety: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  cropLocation: {
    fontSize: 10,
    color: '#999',
    marginLeft: 2,
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  cropPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  changeContainer: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 4,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  priceRange: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  updatedTime: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  alertContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertMessage: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  alertDetail: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  alertButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  alertButtonText: {
    fontSize: 12,
    color: '#333',
  },
});