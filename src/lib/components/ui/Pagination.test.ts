import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { i18n } from '$lib/i18n';
import Pagination from './Pagination.svelte';

const initialLocale = i18n.locale;

afterEach(() => {
	i18n.locale = initialLocale;
});

describe('Pagination', () => {
	it.each([
		['en', 'Previous', 'Next'],
		['fr', 'Précédent', 'Suivant'],
		['ar', 'السابق', 'التالي']
	] as const)('names the compact controls in %s', (locale, previous, next) => {
		i18n.locale = locale;
		render(Pagination, { current: 1, total: 2, compact: true, onchange: vi.fn() });
		expect(screen.getByRole('button', { name: previous })).toBeDisabled();
		expect(screen.getByRole('button', { name: next })).toBeEnabled();
	});

	it('keeps the visible labels and navigation behavior on the regular controls', async () => {
		i18n.locale = 'en';
		const onchange = vi.fn();
		render(Pagination, { current: 2, total: 3, onchange });

		expect(screen.getByText('Previous')).toBeInTheDocument();
		expect(screen.getByText('Next')).toBeInTheDocument();
		await userEvent.click(screen.getByRole('button', { name: 'Previous' }));
		await userEvent.click(screen.getByRole('button', { name: 'Next' }));
		expect(onchange.mock.calls).toEqual([[1], [3]]);
	});
});
