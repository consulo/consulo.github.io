export interface Slide {
	/** File name in public/screenshots, without the theme */
	screenshot: string;
	caption: string;
	alt: string;
}

/** Screenshots at the top of the page. One of them is picked at random for each visit. */
export const SLIDES: Slide[] = [
	{ screenshot: 'java-completion', caption: 'Completion in Java', alt: 'Orders.java in Consulo, with the completion popup offering the two sorted methods of a stream' },
	{ screenshot: 'java-debugger', caption: 'Debugging Java', alt: 'Orders.java stopped at a breakpoint in Consulo, with the list of three orders open in the debugger' },
	{ screenshot: 'csharp', caption: 'Completion in C#', alt: 'Ball.cs in Consulo, with the completion popup offering Distance and DistanceSquared' },
	{ screenshot: 'rust', caption: 'Type hints in Rust', alt: 'main.rs in Consulo, with inferred types and parameter names shown in the code' },
	{ screenshot: 'python', caption: 'Completion in Python', alt: 'report.py in Consulo, with the completion popup listing the methods of a Counter' },
	{ screenshot: 'go', caption: 'Completion in Go', alt: 'main.go in Consulo, with the completion popup listing the methods of a network connection' },
	{ screenshot: 'vscodium', caption: 'Consulo in VSCodium', alt: 'Orders.java in VSCodium with the Consulo extension, showing completion, usage counts and inferred types' },
];
