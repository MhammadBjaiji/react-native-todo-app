import { View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const AddTodo = () => {
    const {colors} = useTheme();
    const styles = createHomeStyles(colors);
    const addTodo = useMutation(api.todos.addTodo);

    const [newTodo,setNewTodo] = useState("");


    const handleAddTodo = async()=>{
        if (newTodo.trim()){
            try{
                await addTodo({text:newTodo.trim()});
                setNewTodo("");
            }catch (error){
                Alert.alert("Error","Failed to add todo.")
                console.log("Error adding todo:",error);
            }
        }
    }

  return (
    <View style = {styles.inputSection}>
      <View style = {styles.inputWrapper}>
        <TextInput
            style={styles.input}
            placeholder='What needs to be done?'
            value = {newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={handleAddTodo}
            multiline
            placeholderTextColor = {colors.textMuted}
        />

        <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
            <LinearGradient
                colors={newTodo.trim()? colors.gradients.primary: colors.gradients.muted}
                style={[styles.addButton,!newTodo.trim() && styles.addButtonDisabled]}
                >
                    <Ionicons name='add' size={24} color={"#ffffff"}/>
            </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default AddTodo