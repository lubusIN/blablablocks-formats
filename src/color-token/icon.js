/**
 * ColorTokenIcon renders an SVG icon representing a color token swatch.
 *
 * @return {JSX.Element} SVG component for a color token icon.
 */
function ColorTokenIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<rect
				x="4.75"
				y="3.75"
				width="14.5"
				height="16.5"
				rx="2.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<rect
				x="7.25"
				y="6.25"
				width="9.5"
				height="7"
				rx="1"
				fill="currentColor"
			/>
			<path
				d="M7.5 16.5h5.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export default ColorTokenIcon;
