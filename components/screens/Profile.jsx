import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Profile = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Profile</Text>

      <View style={styles.profileCard}>
        <Image
          source={{uri: 'https://i.pinimg.com/736x/33/d2/a7/33d2a732aa1d3195349ad518526c5f42.jpg'}}
          style={styles.avatar}
          resizeMode="cover"
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
        </View>
        <TouchableOpacity activeOpacity={0.8} style={styles.editBtn}>
          <Feather name="edit-3" size={16} color="#001839" />
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* Quick stats */}
      <View style={styles.quickRow}>
        <View style={styles.quickItem}>
          <Ionicons name="cube-outline" size={20} color="#fff" />
          <Text style={styles.quickValue}>12</Text>
          <Text style={styles.quickLabel}>Orders</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.quickItem}>
          <Ionicons name="heart-outline" size={20} color="#fff" />
          <Text style={styles.quickValue}>4</Text>
          <Text style={styles.quickLabel}>Wishlist</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.quickItem}>
          <Ionicons name="cart-outline" size={20} color="#fff" />
          <Text style={styles.quickValue}>2</Text>
          <Text style={styles.quickLabel}>In Cart</Text>
        </View>
      </View>

      {/* Settings / menu */}
      <View style={styles.menuList}>
        <TouchableOpacity activeOpacity={0.7} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Ionicons name="receipt-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>My Orders</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Ionicons name="location-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>Shipping Address</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Ionicons name="card-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>Payment Methods</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Ionicons name="notifications-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>Notifications</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <Ionicons name="help-circle-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>Help & Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={[styles.menuRow, { marginTop: 6 }]}>
          <View style={styles.menuLeft}>
            <Ionicons name="log-out-outline" size={20} color="#fff" />
            <Text style={styles.menuText}>Log out</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#001839',
    padding: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  profileCard: {
    backgroundColor: '#0d50ae',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
    backgroundColor: '#093f8a',
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  email: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 2,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    marginLeft: 8,
  },
  editBtnText: {
    color: '#001839',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  quickRow: {
    backgroundColor: '#0d50ae',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quickItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '70%',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  quickValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  quickLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 2,
  },
  menuList: {
    marginTop: 4,
  },
  menuRow: {
    backgroundColor: '#0d50ae',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});