/**
 * CounterIcon renders an SVG icon that represents a number counter.
 *
 * @return {JSX.Element} SVG component for a counter icon.
 */
function CounterIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<rect
				x="3.75"
				y="5.75"
				width="16.5"
				height="12.5"
				rx="2"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<path
				d="M12 5.75v12.5M7.75 9.5v5M6.75 10.5l1-1"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<rect
				x="14.5"
				y="9.5"
				width="3.25"
				height="5"
				rx="1.625"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
		</svg>
	);
}

export default CounterIcon;
