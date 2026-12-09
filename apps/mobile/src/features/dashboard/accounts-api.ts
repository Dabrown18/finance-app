import { baseApi, persistEndpoints } from '@/core/api';

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit';
  /** Last 4 digits only — full account numbers never reach the client. */
  mask: string;
  /** Integer cents. Negative for money owed on credit accounts. */
  balanceCents: number;
}

export const accountsApi = baseApi
  .enhanceEndpoints({ addTagTypes: ['Account'] })
  .injectEndpoints({
    endpoints: (build) => ({
      getAccounts: build.query<Account[], void>({
        query: () => '/accounts',
        providesTags: ['Account'],
      }),
    }),
  });

// Opt in to offline reads: this query's last result is saved to disk.
persistEndpoints('getAccounts');

export const { useGetAccountsQuery } = accountsApi;
