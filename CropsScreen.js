import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function CropsScreen() {
  const crops = [
    {
      name: 'Wheat Field A',
      variety: 'Winter Wheat',
      planted: 'March 15, 2024',
      stage: 'Flowering',
      area: '25 acres',
      health: 'Excellent',
      nextAction: 'Monitor for pests',
      icon: '🌾',
    },
    {
      name: 'Corn Field B',
      variety: 'Sweet Corn',
      planted: 'April 10, 2024',
      stage: 'Vegetative',
      area: '18 acres',
      health: 'Good',
      nextAction: 'Apply fertilizer',
      icon: '🌽',
    },
    {
      name: 'Tomato Greenhouse',
      variety: 'Cherry Tomatoes',
      planted: 'February 20, 2024',
      stage: 'Fruiting',
      area: '2 acres',
      health: 'Fair',
      nextAction: 'Check irrigation',
      icon: '🍅',
    },
  ];

  const farmOverview = {
    totalAcres: 45,
    activeCrops: 3,
    avgHealth: 85,
    daysToHarvest: 12,
  };

  const getHealthColor = (health) => {
    switch (health) {
      case 'Excellent': return '#4CAF50';
      case 'Good': return '#2196F3';
      case 'Fair': return '#FF9800';
      default: return '#999';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Crop Management</Text>
          <TouchableOpacity style={styles.addCropButton}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addCropText}>Add New Crop</Text>
          </TouchableOpacity>
        </View>

        {/* Crop Cards */}
        <View style={styles.cropsGrid}>
          {crops.map((crop, index) => (
            <View key={index} style={styles.cropCard}>
              <View style={styles.cropHeader}>
                <Text style={styles.cropIcon}>{crop.icon}</Text>
                <View style={styles.cropTitleSection}>
                  <Text style={styles.cropName}>{crop.name}</Text>
                  <Text style={styles.cropVariety}>{crop.variety}</Text>
                </View>
              </View>

              <View style={styles.cropDetails}>
                <View style={styles.detailRow}>
                  <Ionicons name="calendar" size={16} color="#666" />
                  <Text style={styles.detailText}>Planted: {crop.planted}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="trending-up" size={16} color="#666" />
                  <Text style={styles.detailText}>Stage: {crop.stage}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="resize" size={16} color="#666" />
                  <Text style={styles.detailText}>Area: {crop.area}</Text>
                </View>
                <View style={styles.detailRow}>
                  <View style={[styles.healthIndicator, { backgroundColor: getHealthColor(crop.health) }]} />
                  <Text style={styles.detailText}>Health: </Text>
                  <Text style={[styles.healthText, { color: getHealthColor(crop.health) }]}>
                    {crop.health}
                  </Text>
                </View>
                <View style={styles.nextActionContainer}>
                  <Text style={styles.nextActionLabel}>Next Action:</Text>
                  <Text style={styles.nextActionText}>{crop.nextAction}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Farm Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farm Overview</Text>
          <View style={styles.overviewGrid}>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewValue}>{farmOverview.totalAcres}</Text>
              <Text style={styles.overviewLabel}>Total Acres</Text>
            </View>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewValue}>{farmOverview.activeCrops}</Text>
              <Text style={styles.overviewLabel}>Active Crops</Text>
            </View>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewValue}>{farmOverview.avgHealth}%</Text>
              <Text style={styles.overviewLabel}>Avg Health</Text>
            </View>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewValue}>{farmOverview.daysToHarvest}</Text>
              <Text style={styles.overviewLabel}>Days to Harvest</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  addCropButton: {
    flexDirection: 'row',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  addCropText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  cropsGrid: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  cropCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cropHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cropIcon: {
    fontSize: 32,
  },
  cropTitleSection: {
    marginLeft: 12,
    flex: 1,
  },
  cropName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cropVariety: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  cropDetails: {
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  healthIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  healthText: {
    fontSize: 14,
    fontWeight: '600',
  },
  nextActionContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
  },
  nextActionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  nextActionText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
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
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  overviewCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    width: (width - 60) / 2,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 1,
  },
  overviewValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  overviewLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
});