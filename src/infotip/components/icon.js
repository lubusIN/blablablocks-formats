/**
 * Infotip component renders an SVG icon that represents a infotip.
 *
 * @return {JSX.Element} SVG component for a infotip icon.
 */
function InfotipIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M5.5 4.75h13A1.75 1.75 0 0 1 20.25 6.5v8.5a1.75 1.75 0 0 1-1.75 1.75h-4L12 19.75l-2.5-3h-4A1.75 1.75 0 0 1 3.75 15V6.5A1.75 1.75 0 0 1 5.5 4.75Z"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinejoin="round"
			/>
			<circle cx="12" cy="8.5" r="0.9" fill="currentColor" />
			<path
				d="M12 11v3"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export default InfotipIcon;
