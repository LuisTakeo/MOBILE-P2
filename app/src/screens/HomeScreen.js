import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ExpenseItem from '../components/ExpenseItem';
import { colors, spacing, typography } from '../styles/styles';
import { fetchExpenses, initDb } from '../database/database';

export default function HomeScreen() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadExpenses = useCallback(async () => {
    setError('');
    try {
      await initDb();
      const data = await fetchExpenses();
      setExpenses(data);
    } catch (err) {
      setError('Nao foi possivel carregar os gastos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, [loadExpenses])
  );

  return (
    <View style={styles.container}>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={expenses}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ExpenseItem item={item} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Sem gastos ainda</Text>
              <Text style={styles.emptySubtitle}>
                Toque em "Novo Gasto" para registrar sua primeira despesa.
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  listContent: {
    paddingBottom: spacing.lg,
  },
  emptyState: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: typography.title,
    color: colors.text,
    fontWeight: '600',
  },
  emptySubtitle: {
    textAlign: 'center',
    color: colors.muted,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
  error: {
    color: colors.danger,
    fontSize: typography.label,
    marginBottom: spacing.sm,
  },
});
