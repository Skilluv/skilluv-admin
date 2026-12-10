/**
 * The shared primitives used to hard-code their `aria-label`s in French, so a
 * screen reader announced "Afficher le mot de passe" / "Retirer bug" even when
 * the UI was set to English or Arabic. These tests pin the labels to the
 * active locale instead of one literal string.
 */
import { render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { i18n } from '$lib/i18n';
import Input from './Input.svelte';
import TagInput from './TagInput.svelte';

afterEach(() => i18n.setLocale('fr'));

describe('UI primitives — accessible labels follow the active locale', () => {
	it('translates the password reveal toggle', () => {
		i18n.setLocale('en');
		render(Input, { label: 'Password', type: 'password', value: '' });
		expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument();
	});

	it('translates the tag-removal label and keeps the tag name', () => {
		i18n.setLocale('en');
		render(TagInput, { value: ['bug'] });
		expect(screen.getByRole('button', { name: 'Remove bug' })).toBeInTheDocument();
	});

	it('falls back to the French labels in the default locale', () => {
		render(TagInput, { value: ['bug'] });
		expect(screen.getByRole('button', { name: 'Retirer bug' })).toBeInTheDocument();
	});
});
