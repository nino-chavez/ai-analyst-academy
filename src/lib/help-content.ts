export interface HelpSection {
	title: string;
	body: string;
}

export interface PageHelp {
	pageTitle: string;
	sections: HelpSection[];
}

const helpContent: Record<string, PageHelp> = {
	'/learn': {
		pageTitle: 'Learning Hub',
		sections: [
			{
				title: 'Navigation',
				body: 'Use the sidebar to browse phases, modules, and labs. Click any item to jump directly to it.'
			},
			{
				title: 'Keyboard Shortcuts',
				body: '<kbd>/</kbd> or <kbd>Cmd+K</kbd> to search. <kbd>?</kbd> to toggle this help panel.'
			},
			{
				title: 'Progress Tracking',
				body: 'Your progress is saved automatically as you view sections, understand concepts, and complete exercises.'
			}
		]
	},
	'/learn/phase': {
		pageTitle: 'Module Guide',
		sections: [
			{
				title: 'Section Types',
				body: '<strong>WHY</strong> explains context and motivation. <strong>WHAT</strong> covers core concepts. <strong>HOW</strong> gives practical application steps.'
			},
			{
				title: 'Concepts',
				body: 'Click the circle on concept cards to mark them as understood. This feeds your spaced repetition review queue.'
			},
			{
				title: 'Exercises',
				body: 'Practice, analysis, and design exercises can be tried in the Sandbox. Mark them complete when done.'
			},
			{
				title: 'Keyboard Shortcuts',
				body: '<kbd>?</kbd> toggles this panel. <kbd>/</kbd> opens search. Scroll through sections at your own pace.'
			}
		]
	},
	'/progress': {
		pageTitle: 'Progress Dashboard',
		sections: [
			{
				title: 'Streaks',
				body: 'Complete at least one module section per day to maintain your streak. Streaks reset at midnight.'
			},
			{
				title: 'Review Queue',
				body: 'Concepts you\'ve marked as understood will appear for spaced repetition review. Rate your recall to optimize the schedule.'
			},
			{
				title: 'Phase Progress',
				body: 'Each phase shows modules completed vs total. Click a phase to jump to its overview page.'
			}
		]
	},
	'/sandbox': {
		pageTitle: 'AI Sandbox',
		sections: [
			{
				title: 'Getting Started',
				body: 'The sandbox lets you practice AI prompting in a safe environment. Choose a persona or start from scratch.'
			},
			{
				title: 'API Setup',
				body: 'Bring your own API key for extended usage. Configure it in Settings > API Setup.'
			},
			{
				title: 'Tips',
				body: 'Try different prompt structures. Be specific about format, audience, and constraints. Iterate on responses.'
			}
		]
	},
	'/portfolio': {
		pageTitle: 'Your Portfolio',
		sections: [
			{
				title: 'Deliverables',
				body: 'Each phase has a capstone deliverable. Submit yours to track completion and build your portfolio.'
			},
			{
				title: 'Lab Work',
				body: 'Completed labs automatically appear here. Add notes or links to your work for reference.'
			}
		]
	}
};

export function getHelpForRoute(pathname: string): PageHelp | null {
	// Exact match first
	if (helpContent[pathname]) return helpContent[pathname];

	// Check if it's a module page
	if (pathname.startsWith('/learn/phase/')) return helpContent['/learn/phase'];

	// Check prefix matches
	for (const [route, content] of Object.entries(helpContent)) {
		if (pathname.startsWith(route) && route !== '/') return content;
	}

	return null;
}
