import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserListScreen from './src/screens/UserListScreen';
import UserFormScreen from './src/screens/UserFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="UserList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#F8FAFC',
          }
        }}
      >
        <Stack.Screen 
          name="UserList" 
          component={UserListScreen}
          options={{ 
            title: '📚 Biblioteca Senac',
            headerLargeTitle: true,
          }}
        />
        <Stack.Screen 
          name="UserForm" 
          component={UserFormScreen}
          options={({ route }) => ({ 
            title: route.params?.usuario ? 'Editar Usuário' : 'Novo Usuário'
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}