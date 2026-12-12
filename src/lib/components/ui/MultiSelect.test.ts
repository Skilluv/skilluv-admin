import { render, screen, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import MultiSelect from './MultiSelect.svelte';

const items = [
	{ value: 'code', label: 'Code' },
	{ value: 'design', label: 'Design' }
];

describe('MultiSelect', () => {
	it('does not open or change an existing selection when disabled', async () => {
		const user = userEvent.setup();
		const onchange = vi.fn();
		render(MultiSelect, { items, value: ['code'], disabled: true, onchange });

		const trigger = screen.getByRole('combobox');
		await user.click(trigger);
		expect(screen.queryByRole('listbox')).toBeNull();
		for (const button of within(trigger).getAllByRole('button')) {
			expect(button).toBeDisabled();
			await user.click(button);
		}
		expect(within(trigger).getByText('Code')).toBeInTheDocument();
		expect(onchange).not.toHaveBeenCalled();
	});

	it('still opens and changes the selection when enabled', async () => {
		const user = userEvent.setup();
		const onchange = vi.fn();
		render(MultiSelect, { items, value: ['code'], onchange });

		await user.click(screen.getByRole('combobox'));
		await user.click(screen.getByRole('option', { name: 'Design' }));
		expect(onchange).toHaveBeenCalledWith(['code', 'design']);
	});
});
