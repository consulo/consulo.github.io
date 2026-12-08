export interface TechIcon {
	name: string;
	/** Folder of the icon in the devicon package */
	icon: string;
	/** The icon is black and has to be inverted in the dark theme */
	mono?: boolean;
}

/** Everything here has a Consulo plugin, see FUNCTIONALITY.md in the main repository. */
export const LANGUAGE_ICONS: TechIcon[] = [
	{ name: 'Java', icon: 'java' },
	{ name: 'C#', icon: 'csharp' },
	{ name: 'JavaScript', icon: 'javascript' },
	{ name: 'Rust', icon: 'rust', mono: true },
	{ name: 'Python', icon: 'python' },
	{ name: 'TypeScript', icon: 'typescript' },
	{ name: 'Go', icon: 'go' },
	{ name: 'PHP', icon: 'php' },
	{ name: 'C/C++', icon: 'cplusplus' },
	{ name: 'Ruby', icon: 'ruby' },
	{ name: 'Groovy', icon: 'groovy' },
	{ name: 'Swift', icon: 'swift' },
	{ name: 'Lua', icon: 'lua' },
	{ name: 'Dart', icon: 'dart' },
	{ name: 'F#', icon: 'fsharp' },
	{ name: 'Haxe', icon: 'haxe' },
	{ name: 'Perl', icon: 'perl' },
	{ name: 'PowerShell', icon: 'powershell' },
	{ name: 'Bash', icon: 'bash', mono: true },
];

export const TOOL_ICONS: TechIcon[] = [
	{ name: 'Unity', icon: 'unity', mono: true },
	{ name: 'Spring', icon: 'spring' },
	{ name: 'HTML', icon: 'html5' },
	{ name: 'CSS', icon: 'css3' },
	{ name: 'Angular', icon: 'angular' },
	{ name: 'Vue.js', icon: 'vuejs' },
	{ name: 'Node.js', icon: 'nodejs' },
	{ name: 'Maven', icon: 'maven' },
	{ name: 'Gradle', icon: 'gradle' },
	{ name: 'Docker', icon: 'docker' },
	{ name: 'Git', icon: 'git' },
	{ name: 'GraphQL', icon: 'graphql' },
	{ name: 'PostgreSQL', icon: 'postgresql' },
	{ name: 'MongoDB', icon: 'mongodb' },
	{ name: 'JUnit', icon: 'junit' },
	{ name: 'CMake', icon: 'cmake' },
	{ name: 'Hibernate', icon: 'hibernate' },
	{ name: 'Markdown', icon: 'markdown', mono: true },
	{ name: 'YAML', icon: 'yaml' },
];
