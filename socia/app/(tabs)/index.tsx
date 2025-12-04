import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  RefreshControl,
  View,
  Pressable,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

// Sample post data generator
const generatePosts = () => {
  const postTemplates = [
    "Just finished an amazing workout session! 💪 Feeling energized and ready to take on the day.",
    "Coffee and code - the perfect combination for a productive morning ☕️💻",
    "Exploring new places and making memories. Travel is the only thing you buy that makes you richer ✈️",
    "Reading a great book today. There's nothing quite like getting lost in a good story 📚",
    "Sunset views never get old. Nature's beauty is truly breathtaking 🌅",
    "Trying out a new recipe tonight. Cooking is my favorite form of therapy 🍳",
    "Music has a way of speaking to the soul. What's your favorite song right now? 🎵",
    "Grateful for the little things in life. Sometimes the smallest moments bring the greatest joy 🙏",
    "Weekend vibes! Time to relax and recharge for the week ahead 🌟",
    "Learning something new every day. Growth mindset is the key to success 🚀",
    "Morning run completed! There's something magical about early morning exercise 🏃‍♂️",
    "Quality time with friends and family is priceless. Cherish these moments 👨‍👩‍👧‍👦",
    "Working on exciting new projects. Innovation starts with a single idea 💡",
    "Healthy eating, healthy living. Your body is your temple, treat it well 🥗",
    "Photography captures moments that are gone forever, impossible to reproduce 📸",
  ];

  const usernames = [
    "Alex Chen", "Sarah Johnson", "Mike Williams", "Emma Davis",
    "Chris Brown", "Lisa Anderson", "David Martinez", "Jessica Taylor",
    "Ryan Thompson", "Amanda White", "Kevin Lee", "Rachel Garcia"
  ];

  const timeAgo = [
    "2m ago", "15m ago", "1h ago", "3h ago", "5h ago",
    "8h ago", "12h ago", "1d ago", "2d ago", "3d ago"
  ];

  return postTemplates.map((text, index) => ({
    id: index + 1,
    username: usernames[index % usernames.length],
    text,
    time: timeAgo[index % timeAgo.length],
    likes: Math.floor(Math.random() * 500) + 10,
    comments: Math.floor(Math.random() * 100) + 1,
  }));
};

interface Post {
  id: number;
  username: string;
  text: string;
  time: string;
  likes: number;
  comments: number;
}

export default function FeedScreen() {
  const colorScheme = useColorScheme();
  const [posts, setPosts] = useState<Post[]>(generatePosts());
  const [refreshing, setRefreshing] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPostText, setNewPostText] = useState('');

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setPosts(generatePosts());
      setRefreshing(false);
    }, 1000);
  };

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleCreatePost = () => {
    if (!newPostText.trim()) {
      Alert.alert('Empty Post', 'Please write something before posting!');
      return;
    }

    const newPost: Post = {
      id: Math.max(...posts.map(p => p.id)) + 1,
      username: 'You',
      text: newPostText,
      time: 'Just now',
      likes: 0,
      comments: 0,
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
    setShowCreateModal(false);
    Alert.alert('Success', 'Your post has been published! 🎉');
  };

  const modalBackgroundColor = colorScheme === 'dark' ? '#1a1a1a' : '#ffffff';
  const inputBackgroundColor = colorScheme === 'dark' ? '#2a2a2a' : '#f5f5f5';
  const inputTextColor = colorScheme === 'dark' ? '#ffffff' : '#000000';

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Feed</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Stay updated with the latest posts</ThemedText>
      </ThemedView>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {posts.map((post) => (
          <ThemedView key={post.id} style={[
            styles.postCard,
            {
              backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
              borderColor: colorScheme === 'dark' ? '#333' : '#e0e0e0',
            }
          ]}>
            <View style={styles.postHeader}>
              <View style={[
                styles.avatar,
                { backgroundColor: post.username === 'You' ? '#4CAF50' : Colors[colorScheme ?? 'light'].tint }
              ]}>
                <ThemedText style={styles.avatarText}>
                  {post.username.split(' ').map(n => n[0]).join('')}
                </ThemedText>
              </View>
              <View style={styles.postHeaderText}>
                <ThemedText type="defaultSemiBold">{post.username}</ThemedText>
                <ThemedText style={styles.timeText}>{post.time}</ThemedText>
              </View>
            </View>

            <ThemedText style={styles.postText}>{post.text}</ThemedText>

            <View style={styles.postActions}>
              <Pressable
                style={styles.actionButton}
                onPress={() => toggleLike(post.id)}
              >
                <IconSymbol
                  size={20}
                  name={likedPosts.has(post.id) ? "heart.fill" : "heart"}
                  color={likedPosts.has(post.id) ? "#ff4444" : Colors[colorScheme ?? 'light'].icon}
                />
                <ThemedText style={styles.actionText}>
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                </ThemedText>
              </Pressable>

              <Pressable style={styles.actionButton}>
                <IconSymbol
                  size={20}
                  name="bubble.left"
                  color={Colors[colorScheme ?? 'light'].icon}
                />
                <ThemedText style={styles.actionText}>{post.comments}</ThemedText>
              </Pressable>

              <Pressable style={styles.actionButton}>
                <IconSymbol
                  size={20}
                  name="arrow.turn.up.right"
                  color={Colors[colorScheme ?? 'light'].icon}
                />
              </Pressable>
            </View>
          </ThemedView>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable
        style={[
          styles.fab,
          { backgroundColor: Colors[colorScheme ?? 'light'].tint }
        ]}
        onPress={() => setShowCreateModal(true)}
      >
        <IconSymbol size={28} name="plus" color="#fff" />
      </Pressable>

      {/* Create Post Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCreateModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalContainer}
        >
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setShowCreateModal(false)}
          />
          <View style={[styles.modalContent, { backgroundColor: modalBackgroundColor }]}>
            <View style={styles.modalHeader}>
              <ThemedText type="subtitle">Create New Post</ThemedText>
              <Pressable onPress={() => setShowCreateModal(false)}>
                <IconSymbol size={24} name="xmark" color={Colors[colorScheme ?? 'light'].icon} />
              </Pressable>
            </View>

            <TextInput
              style={[
                styles.postInput,
                {
                  backgroundColor: inputBackgroundColor,
                  color: inputTextColor,
                }
              ]}
              value={newPostText}
              onChangeText={setNewPostText}
              placeholder="What's on your mind?"
              placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setNewPostText('');
                  setShowCreateModal(false);
                }}
              >
                <ThemedText>Cancel</ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.modalButton,
                  styles.postButton,
                  { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                ]}
                onPress={handleCreatePost}
              >
                <ThemedText style={{ color: '#fff', fontWeight: '600' }}>Post</ThemedText>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  postCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  postHeaderText: {
    flex: 1,
  },
  timeText: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
  postText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(128, 128, 128, 0.2)',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    opacity: 0.8,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  postInput: {
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 150,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: 'rgba(128, 128, 128, 0.3)',
  },
  postButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
});
