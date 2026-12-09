import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

/** One error shape for every screen, regardless of transport failure mode. */
export interface ApiError {
  status: number | 'NETWORK' | 'TIMEOUT' | 'PARSE' | 'UNKNOWN';
  code: string;
  message: string;
}

/** Shape our backend (and the mock) uses for error bodies. */
interface ErrorBody {
  code?: string;
  message?: string;
}

function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function toApiError(error: FetchBaseQueryError | SerializedError | undefined): ApiError | null {
  if (!error) return null;

  if (isFetchBaseQueryError(error)) {
    switch (error.status) {
      case 'FETCH_ERROR':
        return { status: 'NETWORK', code: 'network_error', message: 'Check your connection and try again.' };
      case 'TIMEOUT_ERROR':
        return { status: 'TIMEOUT', code: 'timeout', message: 'The request timed out. Please try again.' };
      case 'PARSING_ERROR':
        return { status: 'PARSE', code: 'parse_error', message: 'Unexpected response from the server.' };
      case 'CUSTOM_ERROR':
        return { status: 'UNKNOWN', code: 'custom_error', message: error.error };
      default: {
        const body = (error.data ?? {}) as ErrorBody;
        return {
          status: error.status,
          code: body.code ?? `http_${error.status}`,
          message: body.message ?? 'Something went wrong. Please try again.',
        };
      }
    }
  }

  return { status: 'UNKNOWN', code: 'unknown', message: error.message ?? 'Something went wrong.' };
}
