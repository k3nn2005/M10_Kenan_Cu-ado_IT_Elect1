import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

// You can replace these with your actual image imports
const profileImage = require('.'); // Replace with your image path
const postImage = require('.'); // Replace with your image path

const SimpleCommentApp = () => {
  const [comments, setComments] = useState([
    { id: 1, user: 'John', text: 'Great post!', time: '2m ago' },
    { id: 2, user: 'Sarah', text: 'Love this! 😍', time: '5m ago' }
  ]);
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(42);

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: 'You',
        text: newComment.trim(),
        time: 'now'
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const toggleComments = () => {
    setShowComments(!showComments);
  };

  const renderComment = ({ item }) => (
    <View style={styles.commentItem}>
      <View style={styles.commentAvatar}>
        <Text style={styles.commentAvatarText}>
          {item.user.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View style={styles.commentContent}>
        <View style={styles.commentBubble}>
          <Text style={styles.commentUser}>{item.user}</Text>
          <Text style={styles.commentText}>{item.text}</Text>
        </View>
        <Text style={styles.commentTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Simple Comment React Native</Text>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.profileImage}>
              {/* Replace with actual Image component when you have the image */}
              {/* <Image source={profileImage} style={styles.profileImageStyle} /> */}
              <Text style={styles.profileImageText}>U</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>User Name</Text>
              <Text style={styles.profileTime}>2 hours ago</Text>
            </View>
          </View>

          {/* Post Image */}
          <View style={styles.postImageContainer}>
            {/* Replace with actual Image component when you have the image */}
            {/* <Image source={postImage} style={styles.postImage} /> */}
            <View style={styles.postImagePlaceholder}>
              <Text style={styles.postImageText}>Your Image Here</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={toggleLike}
              activeOpacity={0.7}
            >
              <Text style={[styles.actionIcon, liked && styles.likedIcon]}>
                {liked ? '❤️' : '🤍'}
              </Text>
              <Text style={[styles.actionText, liked && styles.likedText]}>
                {likeCount} Likes
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionButton} 
              onPress={toggleComments}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>
                {comments.length} Comments
              </Text>
            </TouchableOpacity>
          </View>

          {/* Comment Input */}
          <View style={styles.commentInputContainer}>
            <View style={styles.inputAvatar}>
              <Text style={styles.inputAvatarText}>Y</Text>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.commentInput}
                value={newComment}
                onChangeText={setNewComment}
                placeholder="Add a comment..."
                placeholderTextColor="#999"
                multiline
                maxLength={500}
              />
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  !newComment.trim() && styles.sendButtonDisabled
                ]}
                onPress={addComment}
                disabled={!newComment.trim()}
                activeOpacity={0.7}
          