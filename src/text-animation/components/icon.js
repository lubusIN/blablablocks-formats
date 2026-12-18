/**
 * TextAnimationIcon component renders an SVG icon for text animation.
 *
 * @return {JSX.Element} SVG component for text animation format.
 */
function TextAnimationIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M4.5 6.5V5h9v1.5M9 5v14M7 19h4"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M17.5 11l1-2.25 1 2.25 2.25 1-2.25 1-1 2.25-1-2.25-2.25-1 2.25-1z"
				fill="currentColor"
			/>
			<circle cx="19.75" cy="18" r="1.25" fill="currentColor" />
		</svg>
	);
}

export default TextAnimationIcon;
