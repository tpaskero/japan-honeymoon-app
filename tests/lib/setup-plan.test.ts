import { pendingMigrations, memberList, stripSslMode } from '@/lib/setup/plan';

test('only unapplied sql files, in order', () => {
  expect(pendingMigrations(['0002_b.sql', '0001_a.sql', 'README.md'], ['0001_a.sql'])).toEqual(['0002_b.sql']);
  expect(pendingMigrations(['0001_a.sql'], ['0001_a.sql'])).toEqual([]);
});

test('members pair emails with names', () => {
  expect(memberList(' A@x.com , b@y.com', 'Trent,Lindsey')).toEqual([
    { email: 'a@x.com', name: 'Trent' },
    { email: 'b@y.com', name: 'Lindsey' },
  ]);
  expect(memberList('c@z.com', undefined)).toEqual([{ email: 'c@z.com', name: 'c' }]);
  expect(memberList(undefined, 'x')).toEqual([]);
});

test('sslmode is removed, the rest kept', () => {
  expect(stripSslMode('postgres://u:p@h:5432/db?sslmode=require&x=1')).toBe('postgres://u:p@h:5432/db?x=1');
});
