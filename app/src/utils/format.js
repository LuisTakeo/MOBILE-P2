export const formatCurrency = (value) => {
  const numberValue = Number(value);
  if (Number.isNaN(numberValue)) {
    return 'R$ 0,00';
  }

  return `R$ ${numberValue.toFixed(2).replace('.', ',')}`;
};

export const formatDate = (value) => {
  if (!value) {
    return 'Data nao informada';
  }

  return value;
};
