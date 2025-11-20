import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme'
import {LinearGradient} from "expo-linear-gradient"
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import SettingsHeader from '@/components/SettingsHeader'
import ProgressStats from '@/components/ProgressStats'
import Preferences from '@/components/Preferences'
import DangerZone from '@/components/DangerZone'

const SettingsScreen = () => {
  const {colors} = useTheme();
  const styles = createSettingsStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <SettingsHeader/>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >

          <ProgressStats/>
          <Preferences/>
          <DangerZone/>
        </ScrollView>

      </SafeAreaView>
    </LinearGradient>
  )
}

export default SettingsScreen