import type { Dict } from './types';


export const en: Dict = {
	langName: 'English',
	meta: {
		home: {
			title: 'Video Shift — Any video, any format',
			description: 'Video Shift is an iPhone app that converts videos to another format, as many as you like at once. MP4, MOV, MKV, AVI, WMV, FLV, WebM, GIF, MP3 and more. Everything is converted on your iPhone, and your videos are never sent anywhere.',
		},
		help: {
			title: 'Help — Video Shift',
			description: 'How to use Video Shift: choosing videos, formats and where to save, converting in batches, originals and the Trash, history, and purchases.',
		},
		privacy: {
			title: 'Privacy Policy — Video Shift',
			description: 'How Video Shift handles information. Everything is converted on your iPhone. Neither your videos nor your usage data are sent anywhere.',
		},
		terms: {
			title: 'Terms of Use — Video Shift',
			description: 'The terms for using Video Shift: conditions of use, the purchase, how original files are handled, and disclaimers.',
		},
	},
	common: {
		help: 'Help',
		privacy: 'Privacy Policy',
		terms: 'Terms of Use',
		contact: 'Contact',
		storeBadgeAlt: 'Download on the App Store',
		comingSoon: 'Coming soon to the App Store',
		footnote: 'For iPhone, iOS 18 or later · Developed by hasecom',
	},
	hero: {
		title: ['Any video,', 'any format.'],
		titleJoiner: ' ',
		lead: 'Video Shift is an iPhone app that converts videos to another format. Clips from an old camcorder, files brought over from a computer, as many as you like in one go. Everything is converted on your iPhone.',
		availability: 'For iPhone · 3 videos free',
		points: ['Convert as many as you like', 'Videos never leave your iPhone', 'No subscription'],
		artLabel: 'A circle whose top half shows the source format and bottom half the target format, cycling through combinations',
	},
	steps: {
		title: 'Choose, pick, convert',
		lead: 'There are no complicated settings. When in doubt, just go with MP4.',
		items: [
			{ title: 'Choose videos', body: 'From Files, Photos, or a whole folder. Videos on iCloud Drive or an external drive work too.' },
			{ title: 'Pick a format', body: 'Choose the format to convert to and where to save. MP4 is recommended, as it plays on almost anything.' },
			{ title: 'Convert them all', body: 'Videos are converted in order from the top. When it’s done, you can open the save location right in the app.' },
		],
	},
	features: {
		title: 'Just conversion, done carefully',
		lead: 'Rather than adding more features, we focused on making conversion trouble-free.',
		items: [
			{
				id: 'batch', art: 'batch', kicker: 'In batches',
				title: 'As many as you like, all at once',
				body: 'Videos in different formats can be chosen together. Choose a folder and every video inside is added to the list.',
				points: ['Videos that don’t need re-encoding are converted quickly with no quality loss', 'See the approximate size after conversion before you start', 'Choose quality, resolution, and whether to remove audio'],
			},
			{
				id: 'background', art: 'background', kicker: 'No waiting',
				title: 'Keeps going while you use other apps',
				body: 'You don’t have to keep the screen open while a long video converts. Progress also appears on the Lock Screen.',
				points: ['Retry only the videos that failed or were canceled', 'If only saving failed, it saves again without converting again'],
				note: 'Continuing while you use other apps requires iOS 26 or later. On earlier versions of iOS, keep the app open until conversion finishes.',
			},
			{
				id: 'keep', art: 'keep', kicker: 'Nothing lost',
				title: 'Your originals are not deleted',
				body: 'If you want originals out of the way after converting, they are only moved to the Trash inside the app. You can put them back at any time.',
				points: ['Only files stored on your iPhone are moved to the Trash. Videos on iCloud, network locations, or in Photos are always kept', 'Originals are moved only when the result is confirmed to match', 'History shows where each converted video is', 'Files with the same name are never overwritten; a number is added instead'],
			},
			{
				id: 'device', art: 'device', kicker: 'Stays with you',
				title: 'Converted on your iPhone only',
				body: 'This is not an app that uploads your videos to a server to convert them. It works with no connection, and family or work videos never leave your hands.',
				points: ['No account to create', 'No ads, no usage tracking', 'The only connection is to the App Store, to confirm purchases'],
			},
		],
		art: {
			selected: '3 videos', convertTo: 'Convert To', lossless: 'Repackage only', convertAll: 'Convert All 3',
			lockTime: '9:41', converting: 'Converting Videos', progress: '2 of 3', continues: 'Continues while you use other apps.',
			history: 'History', trash: 'Trash', restore: 'Put Back', savedIn: 'On My iPhone › Video Shift', retry: 'Retry 1 Video',
			onDevice: 'Converted on this iPhone', sent: 'Videos sent out', sentValue: '0', account: 'Account', accountValue: 'Not needed', ads: 'Ads', adsValue: 'None',
		},
	},
	formats: {
		title: 'Supported formats',
		lead: 'From any format it can read, to any format it can write.',
		fromTitle: 'Videos it can read',
		toTitle: 'Formats to convert to',
		to: [
			{ icon: 'film', title: 'Video', items: ['MP4', 'MP4 (HEVC)', 'MOV', 'M4V', 'MKV', 'WebM', 'AVI', 'WMV', 'FLV', '3GP', 'MPG', 'TS', 'MTS'] },
			{ icon: 'waveform', title: 'Audio only', items: ['MP3', 'M4A', 'WAV', 'FLAC'] },
			{ icon: 'photo', title: 'Animated image', items: ['GIF'] },
		],
		notes: [
			'WebM offers VP8 and VP9, and AVI also offers Motion JPEG. ProRes in MOV is available only on iPhone models that support it.',
			'Converting to AVI, WMV, WebM, MPG and similar formats takes longer, because they can’t be made with the iPhone’s built-in hardware alone.',
			'Copy-protected (DRM) videos can’t be converted.',
		],
	},
	gallery: { title: 'Screens', lead: 'The screens shown on the App Store. Swipe sideways to see more.', captions: [] },
	pricing: {
		title: '3 videos free. Then pay once',
		lead: 'First make sure your own videos convert properly. The free version has every feature.',
		free: { name: 'Free', price: '$0', tagline: 'Convert up to 3 videos', items: ['Every format and every feature', 'Only successful conversions are counted', 'Failed or canceled ones don’t count'] },
		paid: { name: 'Unlimited', price: '$6.99', note: 'one-time', tagline: 'Pay once, use forever', items: ['Convert without a limit', 'No subscription', 'Works on your next iPhone with the same Apple Account'] },
		footnote: 'Price shown is for the U.S. App Store and varies by country or region (¥500 in Japan).',
		cta: 'Start with 3 free videos',
	},
	limits: {
		title: 'What it doesn’t do',
		lead: 'A few things to know before you install.',
		items: [
			{ title: 'It doesn’t download videos', body: 'There is no feature for saving videos from websites or video services. It converts videos you already have.' },
			{ title: 'It can’t convert protected videos', body: 'Copy-protected (DRM) videos, such as purchased or rented movies, can’t be read.' },
			{ title: 'It isn’t an editor', body: 'There is no trimming, joining, or adding subtitles. It changes only the format, quality, resolution, and whether audio is included.' },
			{ title: 'It’s for iPhone only', body: 'Works on iPhone with iOS 18 or later. Not for iPad or Mac.' },
		],
	},
	help: {
		title: 'Help',
		lead: 'How to use Video Shift. If you can’t find what you’re looking for, please contact us.',
		searchLabel: 'Search help',
		searchPlaceholder: 'e.g. save location, Trash, GIF',
		tocLabel: 'Categories',
		backToTop: 'Video Shift home',
		failed: 'Help couldn’t be loaded. Wait a moment, then open this page again.',
		preparing: 'Help is being prepared. If you need a hand, please contact us.',
		none: (q) => `No articles match “${q}”. Try different words, or contact us.`,
		count: (n) => (n === 1 ? '1 article' : `${n} articles`),
		articleTitle: (title) => `${title} — Video Shift Help`,
		crumbsLabel: 'You are here',
		more: (category) => `More in ${category}`,
		missing: 'This article couldn’t be found. Look for it from Help above, or contact us.',
	},
};
