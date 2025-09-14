import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = ({ clearAll }) => {
    const handleClearAll = () => {
        Alert.alert(
        'Clear All Todos',
        'Are you sure you want to delete all todos? This action cannot be undone.',
        [
            { text: 'Cancel', style: 'cancel' },
            { 
            text: 'Clear All', 
            style: 'destructive',
            onPress: () => {
                clearAll();
                Alert.alert('Success', 'All todos have been cleared.');
            }
            }
        ]
        );
    };

    const settingsOptions = [
        {
        id: 'clear-all',
        title: 'Clear All Todos',
        subtitle: 'Delete all todos permanently',
        icon: 'trash-outline',
        iconColor: '#dc2626',
        onPress: handleClearAll,
        showArrow: false,
        },
        {
        id: 'about',
        title: 'About',
        subtitle: 'Todo App v1.0.0',
        icon: 'information-circle-outline',
        iconColor: '#3b82f6',
        onPress: () => {
            Alert.alert(
            'About Todo App',
            'Features:\n• Add, edit, and delete todos\n• Mark todos as complete/pending\n• Filter by status\n• Persistent storage',
            [{ text: 'OK' }]
            );
        },
        showArrow: false,
        },
    ];

    const renderOption = (option) => (
        <TouchableOpacity
        key={option.id}
        style={styles.optionContainer}
        onPress={option.onPress}
        >
        <View style={styles.optionContent}>
            <View style={styles.optionLeft}>
                <View style={[styles.iconContainer, { backgroundColor: `${option.iconColor}20` }]}>
                    <Ionicons name={option.icon} size={24} color={option.iconColor} />
                </View>
                <View style={styles.optionText}>
                    <Text style={styles.optionTitle}>{option.title}</Text>
                    <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                </View>
            </View>
            {option.showArrow && (
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            )}
        </View>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Ionicons name="settings" size={48} color="tomato" />
                    <Text style={styles.headerTitle}>Settings</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>General</Text>
                    {settingsOptions.map(renderOption)}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Build by Abhay
                    </Text>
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
        alignItems: 'center',
        paddingVertical: 32,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1f2937',
        marginTop: 16,
        marginBottom: 8,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 16,
        paddingLeft: 4,
    },
    optionContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    optionText: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1f2937',
        marginBottom: 4,
    },
    optionSubtitle: {
        fontSize: 14,
        color: '#6b7280',
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 24,
    },
    footerText: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 4,
    }
});

export default SettingsScreen;