/**
 * BadgeIcon renders an SVG icon representing a badge.
 *
 * @return {JSX.Element} SVG component for a badge icon.
 */
function BadgeIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<rect
				x="3.25"
				y="6.75"
				width="17.5"
				height="10.5"
				rx="5.25"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<circle cx="8" cy="12" r="1.5" fill="currentColor" />
			<path
				d="M11.5 12h4.75"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export default BadgeIcon;
