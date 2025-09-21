import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../localization/LanguageContext';

// Import Screens
import DashboardScreen from '../screens/DashboardScreen';
import AIAssistantScreen from '../screens/AIAssistantScreen';
import ForumScreen from '../screens/ForumScreen';
import MandiRatesScreen from '../screens/MandiRatesScreen';
import WeatherScreen from '../screens/WeatherScreen';
import CropsScreen from '../screens/CropsScreen';
import TasksScreen from '../screens/TasksScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

// Custom tab bar component with horizontal scroll
function CustomTabBar({ state, descriptors, navigation }) {
  const { t } = useLanguage();
  
  const tabData = [
    { name: 'Dashboard', icon: 'grid', label: t('dashboard') },
    { name: 'AI Assistant', icon: 'chatbubbles', label: t('aiAssistant') },
    { name: 'Weather', icon: 'cloud', label: t('weather') },
    { name: 'Mandi Rates', icon: 'trending-up', label: t('mandiRates') },
    { name: 'Crops', icon: 'leaf', label: t('crops') },
    { name: 'Tasks', icon: 'checkbox', label: t('tasks') },
    { name: 'Forum', icon: 'people', label: t('forum') },
    { name: 'Analytics', icon: 'stats-chart', label: t('analytics') },
    { name: 'Settings', icon: 'settings', label: t('settings') },
  ];

  return (
    <View style={styles.tabBarContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        style={styles.scrollView}
      >
        {tabData.map((tab, index) => {
          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: state.routes[index].key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(tab.name);
            }
          };

          return (
            <TouchableOpacity
              key={tab.name}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={[
                styles.tabItem,
                isFocused && styles.activeTabItem,
              ]}
            >
              <Ionicons
                name={isFocused ? tab.icon : `${tab.icon}-outline`}
                size={22}
                color={isFocused ? '#4CAF50' : '#999'}
              />
              <Text
                style={[
                  styles.tabLabel,
                  isFocused && styles.activeTabLabel,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default function MainNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="AI Assistant" component={AIAssistantScreen} />
      <Tab.Screen name="Weather" component={WeatherScreen} />
      <Tab.Screen name="Mandi Rates" component={MandiRatesScreen} />
      <Tab.Screen name="Crops" component={CropsScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Forum" component={ForumScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingVertical: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scrollView: {
    maxHeight: 70,
  },
  scrollContainer: {
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 12,
    minWidth: 80,
  },
  activeTabItem: {
    backgroundColor: '#f0f8f0',
  },
  tabLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    fontWeight: '500',
    textAlign: 'center',
  },
  activeTabLabel: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});