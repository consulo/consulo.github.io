export interface Language {
	id: string;
	name: string;
	text: string;
	/** Repository of the plugin in the consulo organization */
	repository: string;
	/** File name in public/screenshots, without the theme */
	screenshot: string;
	alt: string;
}

export const LANGUAGES: Language[] = [
	{
		id: 'java',
		name: 'Java',
		text: 'Opens Maven and Gradle projects, and debugs them. Plugins add Spring, JUnit, Lombok and more.',
		repository: 'consulo-java',
		screenshot: 'java-debugger',
		alt: 'Orders.java stopped at a breakpoint in Consulo, with the list of three orders open in the debugger',
	},
	{
		id: 'csharp',
		name: 'C#',
		text: 'Opens MSBuild projects for .NET and Mono. The Unity plugin runs and debugs Unity games.',
		repository: 'consulo-csharp',
		screenshot: 'csharp',
		alt: 'Ball.cs in Consulo, with the completion popup offering Distance and DistanceSquared',
	},
	{
		id: 'rust',
		name: 'Rust',
		text: 'Opens Cargo projects, with completion, navigation and inspections.',
		repository: 'consulo-rust',
		screenshot: 'rust',
		alt: 'main.rs in Consulo, with inferred types and parameter names shown in the code',
	},
	{
		id: 'python',
		name: 'Python',
		text: 'Runs and debugs scripts, and runs unittest and pytest tests.',
		repository: 'consulo-python',
		screenshot: 'python',
		alt: 'report.py in Consulo, with the completion popup listing the methods of a Counter',
	},
	{
		id: 'go',
		name: 'Go',
		text: 'Opens Go modules, with completion, navigation and inspections.',
		repository: 'consulo-google-go',
		screenshot: 'go',
		alt: 'main.go in Consulo, with the completion popup listing the methods of a network connection',
	},
];
