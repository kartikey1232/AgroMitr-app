import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AIAssistantScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI farming assistant. I can help you with crop advisory, subsidy information, and general farming questions. How can I assist you today?",
      time: "1:20:49 AM",
      isAI: true,
    },
  ]);

  const quickQuestions = [
    { icon: 'leaf', text: 'Best time to plant wheat?' },
    { icon: 'card', text: 'Available subsidies for farmers' },
    { icon: 'cloud', text: 'Weather forecast for farming' },
  ];

  const helpCategories = [
    {
      emoji: '🌱',
      title: 'Crop Advisory',
      items: ['Soil preparation', 'Fertilizer recommendations', 'Irrigation schedules', 'Disease identification'],
    },
    {
      emoji: '💰',
      title: 'Subsidies & Loans',
      items: ['Eligibility criteria', 'Application processes', 'Available schemes', 'Documentation required'],
    },
    {
      emoji: '❓',
      title: 'General Q&A',
      items: ['Weather guidance', 'Sowing dates', 'Market insights', 'Best practices'],
    },
  ];

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now(),
        text: message,
        time: new Date().toLocaleTimeString(),
        isAI: false,
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="chatbubbles" size={32} color="#000" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>AI Farming Assistant</Text>
            <Text style={styles.headerSubtitle}>Get instant advice on crops, subsidies, and farming practices</Text>
          </View>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Input Options */}
          <View style={styles.inputOptionsSection}>
            <Text style={styles.sectionTitle}>Input Options</Text>
            <View style={styles.inputOptions}>
              <TouchableOpacity style={styles.inputOption}>
                <Ionicons name="mic" size={20} color="#666" />
                <Text style={styles.inputOptionText}>Voice Input</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.inputOption}>
                <Ionicons name="camera" size={20} color="#666" />
                <Text style={styles.inputOptionText}>Image Upload</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.inputHint}>
              Use voice for hands-free input or upload crop images for disease detection
            </Text>
          </View>

          {/* Quick Questions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Questions</Text>
            {quickQuestions.map((question, index) => (
              <TouchableOpacity key={index} style={styles.quickQuestion}>
                <Ionicons name={question.icon} size={20} color="#666" />
                <Text style={styles.quickQuestionText}>{question.text}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Chat Messages */}
          <View style={styles.chatContainer}>
            {messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageContainer,
                  msg.isAI ? styles.aiMessage : styles.userMessage,
                ]}
              >
                <Text style={[styles.messageText, msg.isAI ? styles.aiMessageText : styles.userMessageText]}>
                  {msg.text}
                </Text>
                <Text style={styles.messageTime}>{msg.time}</Text>
              </View>
            ))}
          </View>

          {/* Help Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What I can help with:</Text>
            {helpCategories.map((category, index) => (
              <View key={index} style={styles.helpCategory}>
                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                <View style={styles.categoryContent}>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  {category.items.map((item, itemIndex) => (
                    <Text key={itemIndex} style={styles.categoryItem}>• {item}</Text>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Message Input */}
        <View style={styles.messageInputContainer}>
          <TextInput
            style={styles.messageInput}
            placeholder="Ask about crops, subsidies, weather, or farming practices..."
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.voiceButton}>
            <Ionicons name="mic" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerText: {
    marginLeft: 16,
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  inputOptionsSection: {
    marginBottom: 24,
  },
  inputOptions: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  inputOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 12,
    elevation: 1,
  },
  inputOptionText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  inputHint: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  quickQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  quickQuestionText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#333',
  },
  chatContainer: {
    marginVertical: 20,
  },
  messageContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    maxWidth: '85%',
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f0f0f0',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  aiMessageText: {
    color: '#333',
  },
  userMessageText: {
    color: '#fff',
  },
  messageTime: {
    fontSize: 10,
    color: '#999',
    marginTop: 8,
  },
  helpCategory: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryEmoji: {
    fontSize: 24,
    marginRight: 16,
  },
  categoryContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  categoryItem: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  messageInputContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    alignItems: 'flex-end',
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    maxHeight: 100,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
});