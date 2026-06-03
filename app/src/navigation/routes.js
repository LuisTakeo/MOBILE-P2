import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Pressable, Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import { colors, spacing, typography } from '../styles/styles';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Controle de Gastos',
            headerRight: () => (
              <Pressable
                onPress={() => navigation.navigate('AddExpense')}
                style={{ marginRight: spacing.md }}
              >
                <Text style={{ color: '#fff', fontSize: typography.label, fontWeight: '600' }}>
                  Novo Gasto
                </Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen
          name="AddExpense"
          component={AddExpenseScreen}
          options={{ title: 'Novo Gasto' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
