/**
 * Marker component renders an SVG icon that represents a marker.
 *
 * @return {JSX.Element} SVG component for a marker icon.
 */
function MarkerIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="m15.25 4.75 4 4-8.5 8.5-4.75.75.75-4.75 8.5-8.5Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinejoin="round"
			/>
			<path
				d="m12.75 7.25 4 4M4.5 20h15"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export default MarkerIcon;
