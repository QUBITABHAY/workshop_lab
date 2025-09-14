import React from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TodoItem from '../../components/TodoItem';
import SimpleAddTodo from '../AddTodo';

const PendingScreen = ({ todos, loading, toggleTodo, deleteTodo, addTodo, navigation }) => {
    const pendingTodos = todos.filter(todo => !todo.completed);

    React.useLayoutEffect(() => {
        navigation.setOptions({
        headerRight: () => null,
        });
    }, [navigation]);

    const handleDelete = (id) => {
        Alert.alert(
        'Delete Todo',
        'Are you sure you want to delete this todo?',
        [
            { text: 'Cancel', style: 'cancel' },
            { 
            text: 'Delete', 
            style: 'destructive',
            onPress: () => deleteTodo(id)
            }
        ]
        );
    };

    const handlePress = (todo) => {
        navigation.navigate('Details', { todoId: todo.id });
    };

    if (loading) {
        return (
        <View style={styles.container}>
            <SimpleAddTodo addTodo={addTodo} />
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="tomato" />
                <Text style={styles.loadingText}>Loading todos...</Text>
            </View>
        </View>
        );
    }

    if (pendingTodos.length === 0) {
        return (
        <View style={styles.container}>
            <SimpleAddTodo addTodo={addTodo} />
            <View style={styles.emptyContainer}>
                <Ionicons name="time-outline" size={64} color="#9ca3af" />
                <Text style={styles.emptyTitle}>No pending todos</Text>
            </View>
        </View>
        );
    }

    return (
        <View style={styles.container}>
            <SimpleAddTodo addTodo={addTodo} />
            <Text style={styles.header}>Pending Todos ({pendingTodos.length})</Text>
            <FlatList
                data={pendingTodos}
                renderItem={({ item }) => (
                <TodoItem
                    todo={item}
                    onToggle={toggleTodo}
                    onDelete={handleDelete}
                    onPress={handlePress}
                />
                )}
                keyExtractor={item => item.id}
                style={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    list: {
        flex: 1,
    },
    headerButton: {
        marginRight: 16,
        padding: 4,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#6b7280',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
        marginTop: 16,
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        color: '#6b7280',
        textAlign: 'center',
        lineHeight: 24,
    },
});

export default PendingScreen;