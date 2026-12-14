import { beforeEach, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Collection from './Collection';

const products = ['Fern', 'Blue Fern', 'Palm'].map((name, index) => ({
  name, id: String(index), price: index * 100, stock: 1, description: '', image: '/plant.png',
}));

function enter(label: RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

beforeEach(() => { render(<Collection products={products} />); });

test('combines trimmed partial names and inclusive price bounds', () => {
  enter(/Search plants/, ' FER ');
  expect(screen.getByRole('status')).toHaveTextContent('2 of 3');
  enter(/Min price/, '100');
  enter(/Max price/, '100.00');
  expect(screen.getByRole('status')).toHaveTextContent('1 of 3');
  expect(screen.getByRole('heading')).toHaveTextContent('Blue Fern');
});

test('handles one-sided limits including zero', () => {
  enter(/Max price/, '0');
  expect(screen.getByRole('heading')).toHaveTextContent('Fern');
  enter(/Max price/, '');
  enter(/Min price/, '200');
  expect(screen.getByRole('heading')).toHaveTextContent('Palm');
});

test.each(['-1', 'abc', '5.999'])('rejects invalid prices such as %s', value => {
  enter(/Min price/, value);
  expect(screen.getByRole('alert')).toHaveTextContent(/non-negative/);
  expect(screen.queryByRole('status')).toBeNull();
});

test('distinguishes reversed ranges from no matches and resets everything', () => {
  enter(/Search plants/, 'cactus');
  enter(/Min price/, '200');
  enter(/Max price/, '100');
  expect(screen.getByRole('alert')).toHaveTextContent(/cannot exceed/);
  enter(/Max price/, '300');
  expect(screen.getByRole('status')).toHaveTextContent(/No plants/);
  fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect(screen.getByRole('status')).toHaveTextContent('3 of 3');
  expect(screen.getAllByRole('heading').map(h => h.textContent)).toEqual(products.map(p => p.name));
  for (const label of [/Search plants/, /Min price/, /Max price/]) {
    expect(screen.getByLabelText(label)).toHaveValue('');
  }
});
