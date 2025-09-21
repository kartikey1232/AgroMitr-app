import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TasksScreen() {
  const taskStats = [
    { label: 'Urgent', value: 2, color: '#f44336' },
    { label: 'Due Today', value: 3, color: '#FF9800' },
    { label: 'Completed', value: 1, color: '#4CAF50' },
    { label: 'Total Hours', value: 12, color: '#2196F3' },
  ];

  const tasks = [
    {
      title: 'Water tomato greenhouse',
      description: 'Check soil moisture and irrigate as needed',
      priority: 'High',
      due: 'Today',
      category: 'Irrigation',
      estimatedTime: '1 hour',
      completed: false,
    },
    {
      title: 'Apply fertilizer to wheat field',
      description: 'Apply nitrogen fertilizer to Field A',
      priority: 'Medium',
      due: 'Tomorrow',
      category: 'Fertilization',
      estimatedTime: '3 hours',
      completed: false,
    },
    {
      title: 'Clean equipment',
      description: 'Clean and maintain farming equipment',
      priority: 'Low',
      due: 'This week',
      category: 'Maintenance',
      estimatedTime: '4 hours',
      completed: false,
    },
    {
      title: 'Harvest cherry tomatoes',
      description: 'Pick ripe cherry tomatoes from greenhouse',
      priority: 'Medium',
      due: 'Today',
      category: 'Harvest',
      estimatedTime: '2 hours',
      completed: false,
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#f44336';
      case 'Medium': return '#FF9800';
      case 'Low': return '#4CAF50';
      default: return '#999';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Task Management</Text>
          <TouchableOpacity style={styles.addTaskButton}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addTaskText}>Add New Task</Text>
          </TouchableOpacity>
        </View>

        {/* Task Stats */}
        <View style={styles.statsContainer}>
          {taskStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Pending Tasks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pending Tasks (4)</Text>
          {tasks.map((task, index) => (
            <View key={index} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <TouchableOpacity style={styles.checkbox}>
                  <Ionicons name="square-outline" size={20} color="#666" />
                </TouchableOpacity>
                <View style={styles.taskInfo}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) }]}>
                    <Text style={styles.priorityText}>{task.priority}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.taskDescription}>{task.description}</Text>
              <View style={styles.taskMeta}>
                <View style={styles.taskMetaLeft}>
                  <Text style={styles.taskDue}>Due: {task.due}</Text>
                  <Text style={styles.taskCategory}>Category: {task.category}</Text>
                  <Text style={styles.taskTime}>Est: {task.estimatedTime}</Text>
                </View>
              </View>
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
  addTaskButton: {
    flexDirection: 'row',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  addTaskText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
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
  taskCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  checkbox: {
    marginRight: 12,
    marginTop: 2,
  },
  taskInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 12,
  },
  priorityText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginLeft: 32,
    marginBottom: 12,
  },
  taskMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 32,
  },
  taskMetaLeft: {
    flex: 1,
  },
  taskDue: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  taskCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  taskTime: {
    fontSize: 12,
    color: '#666',
  },
});