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

export default function ForumScreen() {
  const [searchText, setSearchText] = useState('');

  const forumSections = [
    { name: 'All Discussions', count: 245, active: true },
    { name: 'Crop Management', count: 89, icon: 'leaf' },
    { name: 'Plant Diseases', count: 67, icon: 'bug' },
    { name: 'Equipment & Tools', count: 34, icon: 'build' },
    { name: 'Market Prices', count: 28, icon: 'trending-up' },
    { name: 'Weather & Climate', count: 19, icon: 'cloud' },
    { name: 'Subsidies & Loans', count: 15, icon: 'card' },
  ];

  const discussions = [
    {
      id: 1,
      title: 'Best fertilizer for wheat in winter season?',
      description: "I'm planning to sow wheat next month. What fertilizer combination works best for higher yield?",
      author: 'RameshFarmer',
      category: 'Crops',
      likes: 8,
      replies: 12,
      time: '2 hours ago',
      answered: true,
    },
    {
      id: 2,
      title: 'Yellow spots on tomato leaves - need help!',
      description: 'My tomato plants are showing yellow spots on leaves. Is this a disease? How to treat it?',
      author: 'SunitaGardener',
      category: 'Diseases',
      likes: 5,
      replies: 6,
      time: '4 hours ago',
      answered: false,
    },
    {
      id: 3,
      title: 'Current onion prices in Maharashtra mandis',
      description: 'Sharing latest onion rates from Nashik and Pune mandis. Good prices this week!',
      author: 'PrakashTrader',
      category: 'Market',
      likes: 15,
      replies: 23,
      time: '1 day ago',
      answered: true,
    },
  ];

  const guidelines = [
    {
      emoji: '🤝',
      title: 'Be Respectful',
      description: 'Treat all community members with respect and courtesy.',
    },
    {
      emoji: '🌱',
      title: 'Share Knowledge',
      description: 'Share your farming experiences and learn from others.',
    },
    {
      emoji: '🎯',
      title: 'Stay Relevant',
      description: 'Keep your discussions focused on farming and agriculture topics.',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>Discussion Forum</Text>
            <Text style={styles.subtitle}>Connect with fellow farmers and share knowledge</Text>
          </View>
          <TouchableOpacity style={styles.newDiscussionBtn}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.newDiscussionText}>Start New Discussion</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search discussions..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <View style={styles.content}>
          {/* Forum Sections */}
          <View style={styles.sidebarContainer}>
            <Text style={styles.sidebarTitle}>Forum Sections</Text>
            {forumSections.map((section, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.sectionItem,
                  section.active && styles.activeSectionItem,
                ]}
              >
                <View style={styles.sectionLeft}>
                  {section.icon && (
                    <Ionicons name={section.icon} size={16} color={section.active ? '#fff' : '#666'} />
                  )}
                  <Text style={[
                    styles.sectionName,
                    section.active && styles.activeSectionName,
                  ]}>
                    {section.name}
                  </Text>
                </View>
                <View style={[
                  styles.countBadge,
                  section.active && styles.activeCountBadge,
                ]}>
                  <Text style={[
                    styles.countText,
                    section.active && styles.activeCountText,
                  ]}>
                    {section.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Discussions */}
          <View style={styles.discussionsContainer}>
            {discussions.map((discussion) => (
              <TouchableOpacity key={discussion.id} style={styles.discussionCard}>
                <View style={styles.discussionHeader}>
                  <Text style={styles.discussionTitle}>{discussion.title}</Text>
                  {discussion.answered && (
                    <View style={styles.answeredBadge}>
                      <Text style={styles.answeredText}>Answered</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.discussionDescription}>{discussion.description}</Text>
                <View style={styles.discussionMeta}>
                  <View style={styles.authorInfo}>
                    <Ionicons name="person" size={16} color="#666" />
                    <Text style={styles.authorName}>{discussion.author}</Text>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryText}>{discussion.category}</Text>
                    </View>
                  </View>
                  <View style={styles.discussionStats}>
                    <View style={styles.stat}>
                      <Ionicons name="heart" size={16} color="#666" />
                      <Text style={styles.statText}>{discussion.likes}</Text>
                    </View>
                    <View style={styles.stat}>
                      <Ionicons name="chatbubble" size={16} color="#666" />
                      <Text style={styles.statText}>{discussion.replies}</Text>
                    </View>
                    <Text style={styles.timeText}>{discussion.time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Guidelines */}
          <View style={styles.guidelinesContainer}>
            <Text style={styles.guidelinesTitle}>Forum Guidelines</Text>
            {guidelines.map((guideline, index) => (
              <View key={index} style={styles.guidelineItem}>
                <Text style={styles.guidelineEmoji}>{guideline.emoji}</Text>
                <View style={styles.guidelineContent}>
                  <Text style={styles.guidelineTitle}>{guideline.title}</Text>
                  <Text style={styles.guidelineDescription}>{guideline.description}</Text>
                </View>
              </View>
            ))}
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
  headerLeft: {
    flex: 1,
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
  newDiscussionBtn: {
    flexDirection: 'row',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  newDiscussionText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 20,
    paddingHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
  },
  content: {
    paddingHorizontal: 20,
  },
  sidebarContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  sidebarTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginBottom: 4,
  },
  activeSectionItem: {
    backgroundColor: '#000',
  },
  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionName: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  activeSectionName: {
    color: '#fff',
  },
  countBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  activeCountBadge: {
    backgroundColor: '#333',
  },
  countText: {
    fontSize: 12,
    color: '#666',
  },
  activeCountText: {
    color: '#fff',
  },
  discussionsContainer: {
    marginBottom: 20,
  },
  discussionCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  discussionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  discussionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  answeredBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  answeredText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '500',
  },
  discussionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  discussionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorName: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    marginRight: 8,
  },
  categoryBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 10,
    color: '#666',
  },
  discussionStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#999',
  },
  guidelinesContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  guidelinesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  guidelineItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  guidelineEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  guidelineContent: {
    flex: 1,
  },
  guidelineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  guidelineDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
});