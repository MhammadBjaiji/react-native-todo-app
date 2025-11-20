import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const SettingsHeader = () => {
    const {colors} = useTheme();
    const styles = createSettingsStyles(colors);
  return (
    <View style={styles.header}>
        <View style = {styles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={styles.iconContainer}>
                <Ionicons name='settings' size={28} color={"#fff"}/>
            </LinearGradient>
            <Text style={styles.title}>Settings</Text>
        </View>
    </View>
  )
}

export default SettingsHeader