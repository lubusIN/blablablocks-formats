/* eslint-disable import/no-extraneous-dependencies */
window.IS_REACT_ACT_ENVIRONMENT = true;

jest.mock(
	'@wordpress/i18n',
	() => ( {
		__: ( str ) => str,
	} ),
	{ virtual: true }
);

jest.mock(
	'@wordpress/components',
	() => ( {
		Button: ( { children, onClick, disabled, className } ) => (
			<button
				className={ className }
				disabled={ disabled }
				onClick={ onClick }
			>
				{ children }
			</button>
		),
		TextareaControl: ( { label, value, onChange } ) => (
			<textarea
				aria-label={ label }
				value={ value }
				onChange={ ( event ) => onChange( event.target.value ) }
			/>
		),
		__experimentalVStack: ( { children } ) => <div>{ children }</div>,
	} ),
	{ virtual: true }
);

import { act } from 'react';
import { createRoot } from '@wordpress/element';
import WordsTab from './words-tab';

describe( 'WordsTab', () => {
	let container;
	let root;
	let updateAttributes;
	let removeAttributes;

	beforeEach( () => {
		container = document.createElement( 'div' );
		document.body.appendChild( container );
		root = createRoot( container );
		updateAttributes = jest.fn();
		removeAttributes = jest.fn();
	} );

	afterEach( () => {
		act( () => {
			root.unmount();
		} );
		container.remove();
	} );

	const renderComponent = ( activeAttributes = {} ) => {
		act( () => {
			root.render(
				<WordsTab
					activeAttributes={ activeAttributes }
					removeAttributes={ removeAttributes }
					updateAttributes={ updateAttributes }
				/>
			);
		} );
	};

	const setNativeTextareaValue = ( textarea, value ) => {
		const valueSetter = Object.getOwnPropertyDescriptor(
			window.HTMLTextAreaElement.prototype,
			'value'
		).set;
		valueSetter.call( textarea, value );
		textarea.dispatchEvent( new Event( 'input', { bubbles: true } ) );
	};

	it( 'displays comma-separated text and parses comma-separated edits when entries have no commas', () => {
		renderComponent( { words: '["Design","Build"]' } );

		const textarea = container.querySelector( 'textarea' );
		expect( textarea.value ).toBe( 'Design, Build' );

		act( () => {
			setNativeTextareaValue( textarea, 'Design, Build, Launch' );
		} );

		expect( updateAttributes ).toHaveBeenCalledWith( {
			words: '["Design","Build","Launch"]',
		} );
	} );

	it( 'preserves JSON array representation when an entry contains a comma', () => {
		renderComponent( { words: '["Hello, world","Next"]' } );

		const textarea = container.querySelector( 'textarea' );
		expect( textarea.value ).toBe( '["Hello, world","Next"]' );

		act( () => {
			setNativeTextareaValue( textarea, '["Hello, world","Later"]' );
		} );

		expect( updateAttributes ).toHaveBeenCalledWith( {
			words: '["Hello, world","Later"]',
		} );
	} );

	it( 'preserves JSON array representation when joined display would not round-trip (e.g. literal brackets)', () => {
		renderComponent( { words: '["[1]"]' } );

		const textarea = container.querySelector( 'textarea' );
		expect( textarea.value ).toBe( '["[1]"]' );

		act( () => {
			setNativeTextareaValue( textarea, '["[1]","[2]"]' );
		} );

		expect( updateAttributes ).toHaveBeenCalledWith( {
			words: '["[1]","[2]"]',
		} );
	} );

	it( 'syncs display value when activeAttributes.words changes externally to entries with commas', () => {
		renderComponent( { words: '["Design","Build"]' } );
		const textarea = container.querySelector( 'textarea' );
		expect( textarea.value ).toBe( 'Design, Build' );

		renderComponent( { words: '["Hello, world","Next"]' } );
		expect( textarea.value ).toBe( '["Hello, world","Next"]' );
	} );

	it( 'removes words attribute when input is cleared', () => {
		renderComponent( { words: '["Design","Build"]' } );

		const textarea = container.querySelector( 'textarea' );
		act( () => {
			setNativeTextareaValue( textarea, '   ' );
		} );

		expect( removeAttributes ).toHaveBeenCalledWith( [ 'words' ] );
		expect( updateAttributes ).not.toHaveBeenCalled();
	} );
} );
