/**
 * GradientTextIcon renders an SVG icon that represents gradient text.
 *
 * @return {JSX.Element} SVG component for a gradient text icon.
 */
function GradientTextIcon() {
	return (
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<linearGradient
					id="bbb-gradient-text-icon"
					x1="0%"
					y1="0%"
					x2="100%"
					y2="0%"
				>
					<stop
						offset="0%"
						stopColor="currentColor"
						stopOpacity="1"
					/>
					<stop
						offset="100%"
						stopColor="currentColor"
						stopOpacity="0.25"
					/>
				</linearGradient>
			</defs>
			<path
				d="M12 4.75L6.5 16.5M12 4.75L17.5 16.5M8.5 12.5h7"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<rect
				x="4.5"
				y="18.25"
				width="15"
				height="2"
				rx="1"
				fill="url(#bbb-gradient-text-icon)"
			/>
		</svg>
	);
}

export default GradientTextIcon;
