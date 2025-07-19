'use client';

import DepartureLayout from './components/DepartureLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
	'Before his departure, the Little Prince gently lifted the glass dome and watered his rose for the last time.',

	'The flower, surprisingly, expressed her sincere feelings, admitting her foolish behavior and wishing him happiness, stating she no longer needed protection. Confused, the Little Prince realized he had misunderstood her love and fragility. He placed the dome back and kissed the rose goodbye.',

	'Immediately after, the wild geese appeared. The Little Prince climbed onto the lead goose\'s back, took one last look at his tiny home and the rose beneath its glass, and then soared skyward, beginning his journey among the stars.',
];

export default function TheDepartureChapter() {
	return (
		<>
			<BackgroundMusic src="/audio/the-departure.mp3" />
			<DepartureLayout
				title="The Departure"
				subtitle="When the heart must choose a different path"
				imagePath="/images/illustrations/The_Departure.png"
				content={content}
				nextChapter="/chapters/the-world-of-adults"
				prevChapter="/chapters/the-rose-love"
			/>
		</>
	);
}
