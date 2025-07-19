'use client';

import AsteroidB612Layout from './components/AsteroidB612Layout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
	'On tiny asteroid B-612, where the heavens brush the feet of the sky, the Little Prince awoke each day to sweep his three volcanoes two alive with flickering fire, one silent as a tranquil dream before the first light of dawn.',

	'With gentle hands, he uprooted the young baobab sprouts before their roots could claim his world, stoked the red embers to warm his morning meal, then settled upon the cold crater of the extinct volcano to gaze at the constellations, scattered like jeweled tears across the night.',

	'Though but a single stone adrift in the vast cosmos, his little planet held the universe within its bounds. Whenever a soft melancholy touched his heart, he would turn his metal chair to face the horizon forty-four times each day to watch the sun sink into gold and rose, each sunset a gentle promise of hope.',
];

export default function AsteroidB612Chapter() {
	return (
		<>
			<BackgroundMusic src="/audio/asteroid-b612.mp3" />
			<AsteroidB612Layout
				title="Asteroid B-612"
				subtitle="A tiny world among the cosmos"
				imagePath="/images/illustrations/Asteroid_B612.png"
				content={content}
				nextChapter="/chapters/the-rose-love"
			/>
		</>
	);
}
