import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TodoDetailsScreen = ({ route, navigation, todos, toggleTodo, deleteTodo, updateTodo }) => {
    const { todoId } = route.params;
    const todo = todos.find(t => t.id === todoId);
    
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo?.title || '');
    const [editNote, setEditNote] = useState(todo?.note || '');

    React.useLayoutEffect(() => {
        navigation.setOptions({
        title: 'Todo Details',
        headerRight: () => (
            <TouchableOpacity
            style={styles.headerButton}
            onPress={() => {
                if (isEditing) {
                handleSaveEdit();
                } else {
                setIsEditing(true);
                setEditTitle(todo?.title || '');
                setEditNote(todo?.note || '');
                }
            }}
            >
            <Ionicons 
                name={isEditing ? "checkmark" : "create-outline"} 
                size={24} 
                color="#0f172a" 
            />
            </TouchableOpacity>
        ),
        });
    }, [navigation, todoId, isEditing, editTitle, editNote]);

    const handleSaveEdit = () => {
        if (!editTitle.trim()) {
        Alert.alert('Error', 'Title cannot be empty');
        return;
        }
        
        updateTodo(todoId, {
        title: editTitle.trim(),
        note: editNote.trim()
        });
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditTitle(todo?.title || '');
        setEditNote(todo?.note || '');
    };

    if (!todo) {
        return (
        <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={64} color="#ff4444" />
            <Text style={styles.errorTitle}>Todo not found</Text>
            <Text style={styles.errorText}>
            This todo may have been deleted or doesn't exist.
            </Text>
            <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            >
            <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
        </View>
        );
    }

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleString();
    };

    const handleDelete = () => {
        Alert.alert(
        'Delete Todo',
        'Are you sure you want to delete this todo?',
        [
            { text: 'Cancel', style: 'cancel' },
            { 
            text: 'Delete', 
            style: 'destructive',
            onPress: () => {
                deleteTodo(todo.id);
                navigation.goBack();
            }
            }
        ]
        );
    };

    const handleToggle = () => {
        toggleTodo(todo.id);
    };

    return (
        <ScrollView style={styles.container}>
        <View style={styles.content}>
            <View style={styles.header}>
            <View style={styles.titleRow}>
                <TouchableOpacity
                style={styles.checkbox}
                onPress={handleToggle}
                >
                <Ionicons
                    name={todo.completed ? 'checkmark-circle' : 'ellipse-outline'}
                    size={32}
                    color={todo.completed ? 'tomato' : 'gray'}
                />
                </TouchableOpacity>
                
                {isEditing ? (
                <TextInput
                    style={[styles.titleInput, todo.completed && styles.completedTitle]}
                    value={editTitle}
                    onChangeText={setEditTitle}
                    placeholder="Enter todo title..."
                    autoFocus
                />
                ) : (
                <Text style={[styles.title, todo.completed && styles.completedTitle]}>
                    {todo.title}
                </Text>
                )}
            </View>
            
            {isEditing && (
                <View style={styles.editActions}>
                <TouchableOpacity style={styles.cancelEditButton} onPress={handleCancelEdit}>
                    <Text style={styles.cancelEditText}>Cancel</Text>
                </TouchableOpacity>
                </View>
            )}
            
            <View style={styles.statusContainer}>
                <View style={[
                styles.statusBadge, 
                todo.completed ? styles.completedBadge : styles.pendingBadge
                ]}>
                <Text style={[
                    styles.statusText,
                    todo.completed ? styles.completedStatusText : styles.pendingStatusText
                ]}>
                    {todo.completed ? 'Completed' : 'Pending'}
                </Text>
                </View>
            </View>
            </View>

            <View style={styles.section}>
            <Text style={styles.sectionTitle}>Note</Text>
            {isEditing ? (
                <TextInput
                style={styles.noteInput}
                value={editNote}
                onChangeText={setEditNote}
                placeholder="Add a note..."
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                />
            ) : (
                <Text style={[styles.note, todo.completed && styles.completedNote]}>
                {todo.note || 'No note added'}
                </Text>
            )}
            </View>

            <View style={styles.section}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Created:</Text>
                <Text style={styles.detailValue}>{formatDate(todo.createdAt)}</Text>
            </View>
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Last updated:</Text>
                <Text style={styles.detailValue}>{formatDate(todo.updatedAt)}</Text>
            </View>
            </View>

            <View style={styles.actions}>
            <TouchableOpacity
                style={styles.toggleButton}
                onPress={handleToggle}
            >
                <Ionicons
                name={todo.completed ? 'refresh' : 'checkmark'}
                size={20}
                color="white"
                />
                <Text style={styles.toggleButtonText}>
                {todo.completed ? 'Mark Pending' : 'Mark Complete'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDelete}
            >
                <Ionicons name="trash" size={20} color="white" />
                <Text style={styles.deleteButtonText}>Delete Todo</Text>
            </TouchableOpacity>
            </View>
        </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    content: {
        padding: 16,
    },
    header: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    checkbox: {
        marginRight: 16,
    },
    title: {
        flex: 1,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    titleInput: {
        flex: 1,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
        borderBottomWidth: 1,
        borderBottomColor: '#d1d5db',
        paddingVertical: 8,
    },
    editActions: {
        alignItems: 'flex-end',
        marginTop: 8,
    },
    cancelEditButton: {
        paddingVertical: 4,
        paddingHorizontal: 8,
    },
    cancelEditText: {
        color: '#6b7280',
        fontSize: 14,
    },
    noteInput: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 8,
        padding: 12,
        minHeight: 100,
        textAlignVertical: 'top',
    },
    completedTitle: {
        textDecorationLine: 'line-through',
        color: '#6b7280',
    },
    statusContainer: {
        alignItems: 'flex-start',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    completedBadge: {
        backgroundColor: '#dcfce7',
    },
    pendingBadge: {
        backgroundColor: '#fef3c7',
    },
    statusText: {
        fontSize: 14,
        fontWeight: '600',
    },
    completedStatusText: {
        color: '#166534',
    },
    pendingStatusText: {
        color: '#a16207',
    },
    section: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 12,
    },
    note: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    completedNote: {
        color: '#6b7280',
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 16,
        color: '#6b7280',
    },
    detailValue: {
        fontSize: 16,
        color: '#1f2937',
        fontWeight: '500',
    },
    actions: {
        gap: 12,
    },
    toggleButton: {
        backgroundColor: 'tomato',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 12,
        gap: 8,
    },
    toggleButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    deleteButton: {
        backgroundColor: '#dc2626',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 12,
        gap: 8,
    },
    deleteButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    headerButton: {
        marginRight: 16,
        padding: 4,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
        paddingHorizontal: 32,
    },
    errorTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
        marginTop: 16,
        marginBottom: 8,
    },
    errorText: {
        fontSize: 16,
        color: '#6b7280',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 24,
    },
    backButton: {
        backgroundColor: 'tomato',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    backButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default TodoDetailsScreen;