const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** Money is stored as integer cents everywhere to avoid floating-point rounding errors. */
export const formatCents = (cents: number) => usd.format(cents / 100);
