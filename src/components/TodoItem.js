import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TodoItem = ({ todo, onToggle, onDelete, onPress }) => {
    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString();
    };

    return (
        <TouchableOpacity style={styles.container} onPress={() => onPress?.(todo)}>
            <View style={styles.content}>
                <TouchableOpacity
                style={styles.checkbox}
                onPress={() => onToggle(todo.id)}
                >
                    <Ionicons
                        name={todo.completed ? 'checkmark-circle' : 'ellipse-outline'}
                        size={24}
                        color={todo.completed ? 'tomato' : 'gray'}
                    />
                </TouchableOpacity>
                
                <View style={styles.textContainer}>
                    <Text style={[styles.title, todo.completed && styles.completedTitle]}>
                        {todo.title}
                    </Text>
                    {todo.note ? (
                        <Text style={[styles.note, todo.completed && styles.completedNote]}>
                        {todo.note}
                        </Text>
                    ) : null}
                    <Text style={styles.date}>
                        {formatDate(todo.createdAt)}
                    </Text>
                </View>
                
                <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => onDelete(todo.id)}
                >
                    <Ionicons name="trash-outline" size={20} color="#ff4444" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        marginHorizontal: 16,
        marginVertical: 4,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    checkbox: {
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1f2937',
        marginBottom: 4,
    },
    completedTitle: {
        textDecorationLine: 'line-through',
        color: '#6b7280',
    },
    note: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 4,
    },
    completedNote: {
        color: '#9ca3af',
    },
    date: {
        fontSize: 12,
        color: '#9ca3af',
    },
    deleteButton: {
        padding: 8,
    },
});

export default TodoItem;