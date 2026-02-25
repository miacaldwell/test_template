import { queryKeys } from '@/services/queryKeys';

describe('queryKeys', () => {
  describe('member', () => {
    it('returns a data query key', () => {
      const key = queryKeys.member.data();
      expect(key).toEqual(['memberData']);
    });

    it('returns a json query key', () => {
      const key = queryKeys.member.json();
      expect(key).toEqual(['memberJson']);
    });

    it('returns a me query key', () => {
      const key = queryKeys.member.me();
      expect(key).toEqual(['me']);
    });

    it('returns readonly tuples', () => {
      const data = queryKeys.member.data();
      const json = queryKeys.member.json();
      const me = queryKeys.member.me();

      // Each call returns a fresh array reference
      expect(queryKeys.member.data()).not.toBe(data);
      expect(queryKeys.member.json()).not.toBe(json);
      expect(queryKeys.member.me()).not.toBe(me);

      // But the values are always the same
      expect(queryKeys.member.data()).toEqual(data);
      expect(queryKeys.member.json()).toEqual(json);
      expect(queryKeys.member.me()).toEqual(me);
    });

    it('returns arrays with exactly one element', () => {
      expect(queryKeys.member.data()).toHaveLength(1);
      expect(queryKeys.member.json()).toHaveLength(1);
      expect(queryKeys.member.me()).toHaveLength(1);
    });
  });
});
