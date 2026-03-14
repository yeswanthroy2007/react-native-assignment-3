import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { getUser, logoutUser } from '../utils/storage';
import { ChevronLeft, LogOut } from 'lucide-react-native';

const ProfileScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const data = await getUser();
      setUser(data);
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigation.reset({ index: 0, routes: [{ name: 'AuthStack' }] });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() || 'U'}</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user?.name || 'User'}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user?.email || 'email@example.com'}</Text>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={20} color={COLORS.danger} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
  },
  headerTitle: { fontSize: SIZES.fontMd, fontWeight: '700', color: COLORS.text },
  content: { flex: 1, padding: SIZES.padding },
  avatarContainer: { alignItems: 'center', marginVertical: 30 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 40, color: COLORS.white, fontWeight: '800' },
  infoSection: {
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
  },
  label: { fontSize: SIZES.fontSm, color: COLORS.textSecondary, marginBottom: 5 },
  value: { fontSize: SIZES.fontMd, fontWeight: '600', color: COLORS.text, marginBottom: 15 },
  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: 15 },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    padding: 15,
    borderRadius: SIZES.radius,
    backgroundColor: '#fee2e2',
  },
  logoutText: { color: COLORS.danger, fontWeight: '700', marginLeft: 10, fontSize: SIZES.fontMd },
});

export default ProfileScreen;
