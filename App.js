import "react-native-gesture-handler";
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";

import { loadTodos, saveTodos, makeTodo } from "./src/storage/todos";
import AllScreen from "./src/screens/tabs/AllScreen";
import CompletedScreen from "./src/screens/tabs/CompletedScreen";
import PendingScreen from "./src/screens/tabs/PendingScreen";
import TodoDetailsScreen from "./src/screens/TodoDetailsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function App() {
  const [todos, setTodos] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    (async () => {
      try {
        const data = await loadTodos();
        setTodos(data);
      } catch (e) {
        setError("Failed to load todos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = (next) => {
    setTodos(next);
    saveTodos(next).catch(() => {});
  };

  const addTodo = (title, note) => {
    if (!title?.trim()) return;
    const t = makeTodo({ title: title.trim(), note: note?.trim?.() || "" });
    persist([t, ...todos]);
  };

  const updateTodo = (id, patch) => {
    const next = todos.map((t) =>
      t.id === id ? { ...t, ...patch, updatedAt: Date.now() } : t
    );
    persist(next);
  };

  const toggleTodo = (id) => {
    const next = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t
    );
    persist(next);
  };

  const deleteTodo = (id) => persist(todos.filter((t) => t.id !== id));
  const clearAll = () => persist([]);

  function Tabs() {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
          headerStyle: { backgroundColor: "#f1f5f9" },
          headerTintColor: "#0f172a",
          tabBarIcon: ({ focused, color, size }) => {
            let name = "ellipse-outline";
            if (route.name === "All") name = focused ? "list" : "list-outline";
            if (route.name === "Completed")
              name = focused ? "checkmark-circle" : "checkmark-circle-outline";
            if (route.name === "Pending")
              name = focused ? "time" : "time-outline";
            return <Ionicons name={name} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="All">
          {(props) => (
            <AllScreen
              {...props}
              todos={todos}
              loading={loading}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              addTodo={addTodo}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Completed">
          {(props) => (
            <CompletedScreen
              {...props}
              todos={todos}
              loading={loading}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              addTodo={addTodo}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Pending">
          {(props) => (
            <PendingScreen
              {...props}
              todos={todos}
              loading={loading}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              addTodo={addTodo}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    );
  }

  function TodosStack() {
    return (
      <Stack.Navigator>
        <Stack.Screen
          name="Tabs"
          component={Tabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Details">
          {(props) => (
            <TodoDetailsScreen
              {...props}
              todos={todos}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              updateTodo={updateTodo}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    );
  }

  function Root() {
    return (
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: "tomato",
          drawerInactiveTintColor: "gray",
        }}
      >
        <Drawer.Screen
          name="Todos"
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="checkbox-outline" size={size} color={color} />
            ),
          }}
          component={TodosStack}
        />
        <Drawer.Screen
          name="Settings"
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        >
          {(props) => <SettingsScreen {...props} clearAll={clearAll} />}
        </Drawer.Screen>
      </Drawer.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <Root />
    </NavigationContainer>
  );
}
