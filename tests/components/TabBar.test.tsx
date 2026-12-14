import { render, screen } from '@testing-library/react';
import { TabBar } from '@/components/nav/TabBar';

test('TabBar shows the five Woodblock tabs in order', () => {
  render(<TabBar active="/trip" />);
  expect(screen.getAllByRole('link').map((a) => a.textContent)).toEqual(['Today', 'Trip', 'Explore', 'Quests', 'Money']);
});

test('active tab is marked', () => {
  render(<TabBar active="/money" />);
  expect(screen.getByRole('link', { name: 'Money' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Trip' })).not.toHaveAttribute('aria-current');
});
