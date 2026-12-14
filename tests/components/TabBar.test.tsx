import { render, screen } from '@testing-library/react';
import { TabBar } from '@/components/nav/TabBar';

test('TabBar shows six tabs in order', () => {
  render(<TabBar active="/plan" />);
  expect(screen.getAllByRole('link').map((a) => a.textContent)).toEqual([
    'Today', 'Plan', 'Food & Drink', 'Do', 'Budget', 'More',
  ]);
});

test('active tab is marked', () => {
  render(<TabBar active="/budget" />);
  expect(screen.getByRole('link', { name: 'Budget' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Plan' })).not.toHaveAttribute('aria-current');
});
