import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../styles/styles';
import { formatCurrency, formatDate } from '../utils/format';

export default function ExpenseItem({ item }) {
  const formattedValue = formatCurrency(item.valor);
  const formattedDate = formatDate(item.data);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.description}>{item.descricao}</Text>
        <Text style={styles.value}>{formattedValue}</Text>
      </View>
      <Text style={styles.meta}>Categoria: {item.categoria}</Text>
      <Text style={styles.meta}>Data: {formattedDate}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: typography.body,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
    marginRight: spacing.sm,
  },
  value: {
    fontSize: typography.body,
    color: colors.primary,
    fontWeight: '700',
  },
  meta: {
    fontSize: typography.small,
    color: colors.muted,
    marginTop: spacing.xs,
  },
});
