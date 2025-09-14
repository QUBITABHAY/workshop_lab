import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todos';

export const loadTodos = async () => {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error loading todos:', error);
        throw error;
    }
};

export const saveTodos = async (todos) => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
        console.error('Error saving todos:', error);
        throw error;
    }
};

export const makeTodo = ({ title, note = '' }) => {
    const now = Date.now();
    return {
        id: `todo_${now}_${Math.random().toString(36).substr(2, 9)}`,
        title,
        note,
        completed: false,
        createdAt: now,
        updatedAt: now,
    };
};