/**
 * Centralized query key factory for TanStack Query.
 * All query keys across the app should be defined here to avoid string drift.
 *
 * Usage:
 *  queryKey: queryKeys.users.detail(id)
 *  queryClient.invalidateQueries({ queryKey: queryKeys.users.all() })
 */
export const queryKeys = {
  member: {
    data: () => ['memberData'] as const,
    json: () => ['memberJson'] as const,
    me: () => ['me'] as const,
  },
};
