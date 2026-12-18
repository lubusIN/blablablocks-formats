/**
 * PulseIcon component renders an SVG icon that represents a pulse effect.
 *
 * @return {JSX.Element} SVG component for a pulse icon.
 */
function PulseIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<circle cx="12" cy="12" r="2.5" fill="currentColor" />
			<circle
				cx="12"
				cy="12"
				r="5.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeOpacity="0.7"
			/>
			<circle
				cx="12"
				cy="12"
				r="8.5"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeOpacity="0.35"
			/>
		</svg>
	);
}

export default PulseIcon;
