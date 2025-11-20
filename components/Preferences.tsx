import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const Preferences = () => {
    const [isAutoSync, setAutoSync] = useState(true);
    const [isNotificationEnabled, setNotificationEnabled] = useState(true);
    const {colors,isDarkMode,toggleDarkMode} = useTheme();

    const styles = createSettingsStyles(colors);

    
  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
                <LinearGradient colors={colors.gradients.primary} style={styles.settingIcon}>
                    <Ionicons name='moon' size={18} color={"#fff"}/>
                </LinearGradient>
                <Text style={styles.settingText}>Dark Mode</Text>
            </View>
            <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                thumbColor={"#fff"}
                trackColor={{false:colors.border,true:colors.primary}}
                ios_backgroundColor={colors.border}
            />
        </View>

        <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
                <LinearGradient colors={colors.gradients.warning} style={styles.settingIcon}>
                    <Ionicons name='notifications' size={18} color={"#fff"}/>
                </LinearGradient>
                <Text style={styles.settingText}>Notifications</Text>
            </View>
            <Switch
                value={isNotificationEnabled}
                onValueChange={()=>setNotificationEnabled(!isNotificationEnabled)}
                thumbColor={"#fff"}
                trackColor={{false:colors.border,true:colors.warning}}
                ios_backgroundColor={colors.border}
            />
        </View>

        <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
                <LinearGradient colors={colors.gradients.success} style={styles.settingIcon}>
                    <Ionicons name='sync' size={18} color={"#fff"}/>
                </LinearGradient>
                <Text style={styles.settingText}>Auto Sync</Text>
            </View>
            <Switch
                value={isAutoSync}
                onValueChange={()=>setAutoSync(!isAutoSync)}
                thumbColor={"#fff"}
                trackColor={{false:colors.border,true:colors.success}}
                ios_backgroundColor={colors.border}
            />
        </View>
    </LinearGradient>
  )
}

export default Preferences