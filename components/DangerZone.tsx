import { View, Text, Alert, TouchableOpacity } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const DangerZone = () => {
    const {colors} = useTheme();
    const styles = createSettingsStyles(colors);

    const clearTodos = useMutation(api.todos.clearTodos);

    const handleClearTodos = async()=>{
        Alert.alert("Confirm Deletion","Are you sure you want to delete all todos?",[
            {text:"Cancel",style:"cancel"},
            {text:"Reset",style:"destructive",onPress: async()=>{
                try{
                    const result = await clearTodos();
                    Alert.alert("Success",`deleted ${result.deleteCount}`)
                }catch(error){
                    Alert.alert("Error","Failed to clear todos.");
                    console.log("Failed to clear todos:",error);
                }
            }}
        ])
    }

  return (
    <LinearGradient colors={colors.gradients.surface} style={styles.section}>
        <Text style={styles.sectionTitleDanger}>Danger Zone</Text>

        <TouchableOpacity
            style={[styles.actionButton,{borderBottomWidth: 0}]}
            activeOpacity={0.7}
            onPress={handleClearTodos}
        >
            <View style={styles.actionLeft}>
                <LinearGradient colors={colors.gradients.danger} style={styles.actionIcon}>
                    <Ionicons name='trash' size={18} color={"#fff"}/>
                </LinearGradient>
                <Text style={styles.actionTextDanger}>Reset App</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted}/>
        </TouchableOpacity>
    </LinearGradient>
  )
}

export default DangerZone