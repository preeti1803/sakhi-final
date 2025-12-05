import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  TextInput,
  Modal,
  Switch,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BottomNavigation from './navigation/bottomnavigation';

export default function CommunityScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [modalVisible, setModalVisible] = useState(false);
  const [replyModalVisible, setReplyModalVisible] = useState(false);
  const [userName, setUserName] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [selectedModalCategory, setSelectedModalCategory] = useState('general');
  const [replyPostIndex, setReplyPostIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<string>('Community');

  const categories = [
    { id: 'general', name: 'General', emoji: '💬' },
    { id: 'health', name: 'Health', emoji: '❤️' },
    { id: 'cycle', name: 'Cycle', emoji: '🌸' },
    { id: 'nutrition', name: 'Nutrition', emoji: '🥗' },
  ];

  const handleTabPress = (tab: string) => {
    setActiveTab(tab);
    navigation.navigate(tab as never);
  };

  const [communityPosts, setCommunityPosts] = useState({
    general: [
      {
        name: 'Asha Tai',
        time: '2h ago',
        post: 'Feeling low energy lately. Any natural remedies?',
        likes: 24,
        comments: 2,
        emoji: '🌿',
        isUser: false,
        replies: [
          { name: 'Neeta', text: 'Try adding iron-rich foods!' },
          { name: 'Sita', text: 'A morning walk really helps.' },
        ],
        likedByUser: false,
      },
    ],
    health: [
      {
        name: 'Priya',
        time: '1h ago',
        post: 'My doctor suggested yoga for cramps. It’s helping a lot!',
        likes: 31,
        comments: 1,
        emoji: '🧘‍♀️',
        isUser: false,
        replies: [{ name: 'Ritu', text: 'Yoga has worked wonders for me too!' }],
        likedByUser: false,
      },
    ],
    cycle: [],
    nutrition: [],
  });

  const handleAddPost = () => {
    if (!userMessage.trim()) {
      Alert.alert('Empty Post', 'Please write something before posting.');
      return;
    }

    const newPost = {
      name: anonymous ? 'Anonymous User' : userName || 'You',
      time: 'Just now',
      post: userMessage,
      likes: 0,
      comments: 0,
      emoji: '💬',
      isUser: true,
      replies: [],
      likedByUser: false,
    };

    const updatedPosts = {
      ...communityPosts,
      [selectedModalCategory]: [
        newPost,
        ...communityPosts[selectedModalCategory as keyof typeof communityPosts],
      ],
    };

    setCommunityPosts(updatedPosts);
    setUserName('');
    setUserMessage('');
    setAnonymous(false);
    setSelectedModalCategory('general');
    setModalVisible(false);
  };

  const handleLikePost = (category: string, index: number) => {
    const updatedPosts = { ...communityPosts };
    const post = updatedPosts[category as keyof typeof communityPosts][index];

    // Toggle like/unlike
    if (post.likedByUser) {
      post.likes -= 1;
      post.likedByUser = false;
    } else {
      post.likes += 1;
      post.likedByUser = true;
    }

    setCommunityPosts(updatedPosts);
  };

  const handleAddReply = () => {
    if (replyPostIndex === null || !replyMessage.trim()) return;

    const updatedPosts = { ...communityPosts };
    const post =
      updatedPosts[selectedCategory as keyof typeof communityPosts][
        replyPostIndex
      ];

    post.replies.push({
      name: anonymous ? 'Anonymous User' : userName || 'You',
      text: replyMessage,
    });
    post.comments = post.replies.length;

    setCommunityPosts(updatedPosts);
    setReplyMessage('');
    setReplyModalVisible(false);
  };

  const handleDeletePost = (category: string, index: number) => {
    const updatedCategoryPosts = communityPosts[
      category as keyof typeof communityPosts
    ].filter((_, i) => i !== index);
    setCommunityPosts({
      ...communityPosts,
      [category]: updatedCategoryPosts,
    });
  };

  // 🔍 Improved Search Logic
  const filteredPosts = Object.values(communityPosts)
    .flat()
    .filter((post) => {
      const query = searchQuery.toLowerCase();
      return (
        post.name.toLowerCase().includes(query) ||
        post.post.toLowerCase().includes(query)
      );
    });

  const currentPosts =
    searchQuery.trim().length > 0
      ? filteredPosts
      : communityPosts[selectedCategory as keyof typeof communityPosts];

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safeArea} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Community</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Scrollable Body */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            placeholder="Search discussions..."
            placeholderTextColor="#888"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>

        {/* Category Tabs */}
        {!searchQuery && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryRow}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor:
                      selectedCategory === cat.id ? '#F8BBD0' : '#fff',
                  },
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === cat.id && {
                      color: '#000',
                      fontWeight: 'bold',
                    },
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Posts */}
        <View style={styles.postList}>
          {currentPosts.length > 0 ? (
            currentPosts.map((post, index) => (
              <View key={index} style={styles.postCard}>
                <View style={styles.postHeader}>
                  <View style={styles.userIcon}>
                    <Text style={styles.userEmoji}>{post.emoji}</Text>
                  </View>
                  <View style={styles.userInfo}>
                    <Text style={styles.userName}>{post.name}</Text>
                    <Text style={styles.postTime}>{post.time}</Text>
                  </View>
                  {post.isUser && (
                    <TouchableOpacity
                      onPress={() => handleDeletePost(selectedCategory, index)}
                      style={{ marginLeft: 'auto' }}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color="#E91E63"
                      />
                    </TouchableOpacity>
                  )}
                </View>
                <Text style={styles.postText}>{post.post}</Text>

                {/* Actions */}
                <View style={styles.postActions}>
                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() => handleLikePost(selectedCategory, index)}
                  >
                    <Ionicons
                      name={
                        post.likedByUser ? 'heart' : 'heart-outline'
                      }
                      size={16}
                      color="#E91E63"
                    />
                    <Text style={styles.actionText}>{post.likes}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() => {
                      setReplyPostIndex(index);
                      setReplyModalVisible(true);
                    }}
                  >
                    <Ionicons
                      name="chatbubble-outline"
                      size={16}
                      color="#555"
                    />
                    <Text style={styles.actionText}>{post.comments}</Text>
                  </TouchableOpacity>
                </View>

                {/* Replies */}
                {post.replies.length > 0 && (
                  <View style={styles.replySection}>
                    {post.replies.map((reply, i) => (
                      <Text key={i} style={styles.replyText}>
                        <Text style={{ fontWeight: '600' }}>
                          {reply.name}:
                        </Text>{' '}
                        {reply.text}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))
          ) : (
            <Text style={{ textAlign: 'center', marginTop: 20, color: '#777' }}>
              No discussions found.
            </Text>
          )}
        </View>

        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Floating Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="create-outline" size={22} color="#fff" />
        <Text style={styles.fabText}>Start a Discussion</Text>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} setActiveTab={handleTabPress} />

      {/* Add Post Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Start a Discussion</Text>

            <View style={styles.modalDropdown}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.modalCategoryOption,
                    selectedModalCategory === cat.id && {
                      backgroundColor: '#F8BBD0',
                    },
                  ]}
                  onPress={() => setSelectedModalCategory(cat.id)}
                >
                  <Text style={styles.modalCategoryText}>
                    {cat.emoji} {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Post anonymously</Text>
              <Switch value={anonymous} onValueChange={setAnonymous} />
            </View>

            {!anonymous && (
              <TextInput
                placeholder="Your Name"
                placeholderTextColor="#888"
                value={userName}
                onChangeText={setUserName}
                style={styles.modalInput}
              />
            )}

            <TextInput
              placeholder="Write your message..."
              placeholderTextColor="#888"
              value={userMessage}
              onChangeText={setUserMessage}
              multiline
              numberOfLines={4}
              style={[
                styles.modalInput,
                { height: 100, textAlignVertical: 'top' },
              ]}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#ccc' }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#E91E63' }]}
                onPress={handleAddPost}
              >
                <Text style={styles.modalButtonText}>Post</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Reply Modal */}
      <Modal visible={replyModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add a Reply</Text>

            {!anonymous && (
              <TextInput
                placeholder="Your Name"
                placeholderTextColor="#888"
                value={userName}
                onChangeText={setUserName}
                style={styles.modalInput}
              />
            )}

            <TextInput
              placeholder="Write your reply..."
              placeholderTextColor="#888"
              value={replyMessage}
              onChangeText={setReplyMessage}
              multiline
              numberOfLines={4}
              style={[
                styles.modalInput,
                { height: 100, textAlignVertical: 'top' },
              ]}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#ccc' }]}
                onPress={() => setReplyModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#E91E63' }]}
                onPress={handleAddReply}
              >
                <Text style={styles.modalButtonText}>Reply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFF' },
  safeArea: { backgroundColor: '#E91E63' },
  header: {
    backgroundColor: '#E91E63',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 16,
  },
  headerButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  scrollView: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 200 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchInput: { flex: 1, marginLeft: 8, color: '#000' },
  categoryRow: { marginBottom: 16 },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryEmoji: { fontSize: 16, marginRight: 6 },
  categoryText: { fontSize: 14, color: '#444' },
  postList: { gap: 12 },
  postCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  userIcon: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#FCE4EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  userEmoji: { fontSize: 16 },
  userInfo: { flexDirection: 'column' },
  userName: { fontWeight: '600', color: '#000' },
  postTime: { fontSize: 12, color: '#777' },
  postText: { fontSize: 14, color: '#333', marginBottom: 10 },
  postActions: { flexDirection: 'row', gap: 20 },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionText: { fontSize: 12, color: '#555' },
  replySection: {
    backgroundColor: '#FFF0F5',
    padding: 8,
    borderRadius: 8,
    marginTop: 6,
  },
  replyText: { fontSize: 13, color: '#333', marginBottom: 3 },
  fab: {
    position: 'absolute',
    bottom: 140,
    right: 20,
    backgroundColor: '#E91E63',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  fabText: { color: '#fff', fontWeight: '600', marginLeft: 8 },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    width: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E91E63',
    marginBottom: 12,
  },
  modalDropdown: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  modalCategoryOption: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
    marginBottom: 8,
  },
  modalCategoryText: { fontSize: 14, color: '#333' },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    color: '#000',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  modalButtonText: { color: '#fff', fontWeight: '600' },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  switchLabel: { fontSize: 14, color: '#333' },
});
