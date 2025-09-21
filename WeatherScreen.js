import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function WeatherScreen() {
  const currentWeather = {
    temperature: 24,
    condition: 'Partly Cloudy',
    humidity: 65,
    wind: 12,
    visibility: 10,
    uvIndex: 'Moderate',
  };

  const forecast = [
    { day: 'Today', condition: 'Partly Cloudy', high: 26, low: 18, icon: 'partly-sunny' },
    { day: 'Tomorrow', condition: 'Sunny', high: 28, low: 20, icon: 'sunny' },
    { day: 'Wed', condition: 'Light Rain', high: 24, low: 16, icon: 'rainy' },
    { day: 'Thu', condition: 'Cloudy', high: 22, low: 14, icon: 'cloudy' },
    { day: 'Fri', condition: 'Sunny', high: 25, low: 17, icon: 'sunny' },
  ];

  const alerts = [
    {
      message: 'Light rain expected tomorrow evening',
      type: 'warning',
      icon: 'rainy',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Current Weather */}
        <View style={styles.currentWeatherSection}>
          <Text style={styles.sectionTitle}>Current Weather</Text>
          <View style={styles.currentWeatherCard}>
            <View style={styles.tempSection}>
              <Ionicons name="partly-sunny" size={48} color="#4CAF50" />
              <View style={styles.tempInfo}>
                <Text style={styles.temperature}>{currentWeather.temperature}°C</Text>
                <Text style={styles.condition}>{currentWeather.condition}</Text>
              </View>
            </View>
            
            <View style={styles.weatherDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="water" size={20} color="#2196F3" />
                  <Text style={styles.detailLabel}>Humidity</Text>
                  <Text style={styles.detailValue}>{currentWeather.humidity}%</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="flag" size={20} color="#FF9800" />
                  <Text style={styles.detailLabel}>Wind</Text>
                  <Text style={styles.detailValue}>{currentWeather.wind} km/h</Text>
                </View>
              </View>
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Ionicons name="eye" size={20} color="#9C27B0" />
                  <Text style={styles.detailLabel}>Visibility</Text>
                  <Text style={styles.detailValue}>{currentWeather.visibility} km</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="sunny" size={20} color="#FF5722" />
                  <Text style={styles.detailLabel}>UV Index</Text>
                  <Text style={styles.detailValue}>{currentWeather.uvIndex}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 5-Day Forecast */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5-Day Forecast</Text>
          {forecast.map((day, index) => (
            <View key={index} style={styles.forecastCard}>
              <Ionicons name={day.icon} size={24} color="#4CAF50" />
              <View style={styles.forecastInfo}>
                <Text style={styles.forecastDay}>{day.day}</Text>
                <Text style={styles.forecastCondition}>{day.condition}</Text>
              </View>
              <View style={styles.forecastTemp}>
                <Text style={styles.highTemp}>{day.high}°</Text>
                <Text style={styles.lowTemp}>{day.low}°</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Weather Alerts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Weather Alerts</Text>
          {alerts.map((alert, index) => (
            <View key={index} style={styles.alertCard}>
              <Ionicons name={alert.icon} size={20} color="#FF9800" />
              <Text style={styles.alertText}>{alert.message}</Text>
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
  currentWeatherSection: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  currentWeatherCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  tempSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  tempInfo: {
    marginLeft: 20,
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  condition: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  weatherDetails: {
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 2,
  },
  section: {
    margin: 20,
  },
  forecastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  forecastInfo: {
    flex: 1,
    marginLeft: 16,
  },
  forecastDay: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  forecastCondition: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  forecastTemp: {
    alignItems: 'flex-end',
  },
  highTemp: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  lowTemp: {
    fontSize: 14,
    color: '#666',
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3cd',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  alertText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
});