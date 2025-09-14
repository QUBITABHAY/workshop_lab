import React, { useState } from 'react';
import { 
  Alert,
  StyleSheet, 
  Text, 
  TextInput,
  TouchableOpacity, 
  View 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AddTodo = ({ addTodo }) => {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for your todo.');
      return;
    }
    
    addTodo(title.trim(), note.trim());
    setTitle('');
    setNote('');
    setIsExpanded(false);
  };

  const handleCancel = () => {
    setTitle('');
    setNote('');
    setIsExpanded(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.titleInput}
          value={title}
          onChangeText={setTitle}
          placeholder="Add a new todo..."
          onFocus={() => setIsExpanded(true)}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
        />
        
        {isExpanded && (
          <>
            <TextInput
              style={styles.noteInput}
              value={note}
              onChangeText={setNote}
              placeholder="Add a note (optional)..."
              multiline
              numberOfLines={2}
            />
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.addButton, !title.trim() && styles.disabledButton]} 
                onPress={handleAdd}
                disabled={!title.trim()}
              >
                <Ionicons name="add" size={16} color="white" />
                <Text style={styles.addButtonText}>Add Todo</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        
        {!isExpanded && (
          <TouchableOpacity style={styles.expandButton} onPress={() => setIsExpanded(true)}>
            <Ionicons name="add" size={20} color="tomato" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputContainer: {
    padding: 16,
  },
  titleInput: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingVertical: 12,
    marginBottom: 8,
  },
  noteInput: {
    fontSize: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingVertical: 8,
    marginBottom: 16,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  cancelButtonText: {
    color: '#6b7280',
    fontSize: 14,
  },
  addButton: {
    backgroundColor: 'tomato',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 4,
  },
  disabledButton: {
    backgroundColor: '#9ca3af',
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  expandButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 8,
  },
});

export default AddTodo;