import { useGlobalStore } from '../global';
import type { User } from '@/services/users';

const createMockUser = (overrides: Partial<User> = {}): User => ({
  id: 'user-1',
  email: 'test@example.com',
  role: 'admin',
  firstName: 'Test',
  lastName: 'User',
  createdAt: '2024-01-01T00:00:00Z',
  memberId: null,
  ...overrides,
});

describe('useGlobalStore', () => {
  beforeEach(() => {
    useGlobalStore.setState({ user: null });
  });

  describe('initial state', () => {
    it('has user set to null', () => {
      const { user } = useGlobalStore.getState();
      expect(user).toBeNull();
    });
  });

  describe('setUser', () => {
    it('sets a user', () => {
      const mockUser = createMockUser();
      useGlobalStore.getState().setUser(mockUser);

      expect(useGlobalStore.getState().user).toEqual(mockUser);
    });

    it('clears the user when called with null', () => {
      const mockUser = createMockUser();
      useGlobalStore.getState().setUser(mockUser);
      useGlobalStore.getState().setUser(null);

      expect(useGlobalStore.getState().user).toBeNull();
    });

    it('replaces existing user with a new user', () => {
      const firstUser = createMockUser({ id: 'user-1', email: 'first@example.com' });
      const secondUser = createMockUser({ id: 'user-2', email: 'second@example.com' });

      useGlobalStore.getState().setUser(firstUser);
      expect(useGlobalStore.getState().user).toEqual(firstUser);

      useGlobalStore.getState().setUser(secondUser);
      expect(useGlobalStore.getState().user).toEqual(secondUser);
    });

    it('stores user with all nullable fields as null', () => {
      const minimalUser = createMockUser({
        email: null,
        role: null,
        firstName: null,
        lastName: null,
        memberId: null,
      });

      useGlobalStore.getState().setUser(minimalUser);
      const stored = useGlobalStore.getState().user;

      expect(stored).not.toBeNull();
      expect(stored?.email).toBeNull();
      expect(stored?.role).toBeNull();
      expect(stored?.firstName).toBeNull();
      expect(stored?.lastName).toBeNull();
      expect(stored?.memberId).toBeNull();
    });
  });

  describe('getUser', () => {
    it('returns null when no user is set', () => {
      const result = useGlobalStore.getState().getUser();
      expect(result).toBeNull();
    });

    it('returns the current user', () => {
      const mockUser = createMockUser();
      useGlobalStore.getState().setUser(mockUser);

      const result = useGlobalStore.getState().getUser();
      expect(result).toEqual(mockUser);
    });

    it('returns the same reference as the user property', () => {
      const mockUser = createMockUser();
      useGlobalStore.getState().setUser(mockUser);

      const fromGetter = useGlobalStore.getState().getUser();
      const fromProperty = useGlobalStore.getState().user;
      expect(fromGetter).toBe(fromProperty);
    });
  });
});
