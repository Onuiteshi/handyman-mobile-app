import { DARK } from '@/constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ChatScreen() {
  // TODO: Implement chat functionality with backend
  const chats: any[] = [];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      {/* Header */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Animated.Text style={styles.headerTitle}>Chat</Animated.Text>
        <Animated.Text style={styles.headerSubtitle}>
          Message your artisans
        </Animated.Text>
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {chats.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="message-outline" size={64} color={DARK.gray} />
            <Animated.Text style={styles.emptyTitle}>No Messages Yet</Animated.Text>
            <Animated.Text style={styles.emptyText}>
              Start a conversation with an artisan to see your chats here
            </Animated.Text>
          </View>
        ) : (
          chats.map((chat: any, index: number) => (
            <Animated.View
              key={chat.id}
              entering={FadeInDown.delay(200 + index * 100).springify()}
            >
              <Pressable style={styles.chatCard}>
                <View style={styles.avatarContainer}>
                  <MaterialCommunityIcons name="account" size={24} color={DARK.gold} />
                </View>
                <View style={styles.chatInfo}>
                  <Animated.Text style={styles.chatName}>{chat.name}</Animated.Text>
                  <Animated.Text style={styles.chatMessage} numberOfLines={1}>
                    {chat.lastMessage}
                  </Animated.Text>
                </View>
                <View style={styles.chatMeta}>
                  <Animated.Text style={styles.chatTime}>{chat.time}</Animated.Text>
                  {chat.unread > 0 && (
                    <View style={styles.unreadBadge}>
                      <Animated.Text style={styles.unreadText}>{chat.unread}</Animated.Text>
                    </View>
                  )}
                </View>
              </Pressable>
            </Animated.View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK.bg,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 28,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  emptyState: {
    paddingTop: 100,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: DARK.white,
    fontSize: 20,
    fontFamily: 'DMSans-Bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
    textAlign: 'center',
    lineHeight: 20,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: DARK.goldDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  chatInfo: {
    flex: 1,
  },
  chatName: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  chatMessage: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
  },
  chatMeta: {
    alignItems: 'flex-end',
  },
  chatTime: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    marginBottom: 4,
  },
  unreadBadge: {
    backgroundColor: DARK.gold,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: DARK.bg,
    fontSize: 11,
    fontFamily: 'DMSans-Bold',
  },
});
