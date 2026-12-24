/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useState, useEffect } from '@wordpress/element';
import {
	Button,
	TextareaControl,
	__experimentalVStack as VStack, // eslint-disable-line
} from '@wordpress/components';

/**
 * Normalizes a words value (JSON array string or comma-separated string) into a trimmed array of non-empty words.
 *
 * @param {string|undefined} val - Attribute or input value.
 * @return {string[]} Normalized list of words.
 */
const parseWords = ( val ) => {
	if ( ! val ) {
		return [];
	}
	try {
		const parsed = JSON.parse( val );
		if ( Array.isArray( parsed ) ) {
			return parsed.map( ( s ) => String( s ).trim() ).filter( Boolean );
		}
	} catch ( e ) {}
	return String( val )
		.split( ',' )
		.map( ( s ) => s.trim() )
		.filter( Boolean );
};

/**
 * Converts a words attribute value (JSON string or comma-separated) into display text.
 * Preserves JSON array notation whenever comma-joined display would not round-trip
 * to the original entries (e.g. entries with embedded commas or literal brackets).
 *
 * @param {string|undefined} val - Attribute value.
 * @return {string} Friendly display value.
 */
const getDisplayWords = ( val ) => {
	if ( ! val ) {
		return '';
	}
	try {
		const parsed = JSON.parse( val );
		if ( Array.isArray( parsed ) ) {
			const joined = parsed.join( ', ' );
			const normalized = parsed
				.map( ( s ) => String( s ).trim() )
				.filter( Boolean );
			if (
				JSON.stringify( parseWords( joined ) ) ===
				JSON.stringify( normalized )
			) {
				return joined;
			}
			return val;
		}
	} catch ( e ) {}
	return val;
};

/**
 * WordsTab component for managing text animation words/phrases.
 *
 * @param {Object}   props                  - The component properties.
 * @param {Object}   props.activeAttributes - The currently active format attributes.
 * @param {Function} props.removeAttributes - Function to remove attributes.
 * @param {Function} props.updateAttributes - Function to update attributes.
 * @return {JSX.Element}                    - The rendered component.
 */
function WordsTab( { activeAttributes, removeAttributes, updateAttributes } ) {
	const [ wordsInput, setWordsInput ] = useState( () =>
		getDisplayWords( activeAttributes.words )
	);

	useEffect( () => {
		const currentDisplay = getDisplayWords( activeAttributes.words );
		const currentParsed = parseWords( wordsInput );
		const attrParsed = parseWords( activeAttributes.words );

		if (
			JSON.stringify( currentParsed ) !== JSON.stringify( attrParsed )
		) {
			setWordsInput( currentDisplay );
		}
	}, [ activeAttributes.words, wordsInput ] );

	const handleWordsChange = ( newValue ) => {
		setWordsInput( newValue );
		const parsed = parseWords( newValue );
		if ( parsed.length > 0 ) {
			updateAttributes( { words: JSON.stringify( parsed ) } );
		} else {
			removeAttributes( [ 'words' ] );
		}
	};

	const handleClear = () => {
		setWordsInput( '' );
		removeAttributes( [ 'words' ] );
	};

	return (
		<VStack spacing={ 4 }>
			<TextareaControl
				label={ __( 'Words / Phrases', 'blablablocks-formats' ) }
				help={ __(
					'Enter words separated by commas (e.g. Design, Build, Launch) to cycle through in typing mode. If left empty, the selected text is used.',
					'blablablocks-formats'
				) }
				onChange={ handleWordsChange }
				placeholder={ __(
					'e.g. Design, Build, Launch',
					'blablablocks-formats'
				) }
				value={ wordsInput }
				__nextHasNoMarginBottom
			/>
			<Button
				accessibleWhenDisabled
				className="reset-button"
				disabled={ ! activeAttributes.words }
				onClick={ handleClear }
				variant="tertiary"
				__next40pxDefaultSize
			>
				{ __( 'Clear', 'blablablocks-formats' ) }
			</Button>
		</VStack>
	);
}

export default WordsTab;
