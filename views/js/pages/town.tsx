import * as React from 'react';
import House from './house';
import GrassPatch from './grass-patch';
import Road from './road';
import CharacterAvatar from './character';
import { TOWN_GRID, TILE_SIZE } from './townMap';

type CharacterType = {
	row: number;
	col: number;
	name: string;
	color: string;
	emoji: string;
};

const NAMES = ["Alex", "Sam", "Jamie", "Taylor", "Jordan", "Morgan", "Casey", "Riley", "Drew", "Quinn"];
const COLORS = ["#e57373", "#64b5f6", "#81c784", "#ffd54f", "#ba68c8", "#4db6ac", "#f06292", "#a1887f", "#90a4ae", "#ff8a65"];
const EMOJIS = ["🙂", "😎", "🤓", "😃", "😇", "🥳", "😜", "🤠", "🧐", "😺"];

function getRandomInt(max: number): number {
	return Math.floor(Math.random() * max);
}

function createRandomCharacter(): CharacterType {
	return {
		row: getRandomInt(TOWN_GRID.length),
		col: getRandomInt(TOWN_GRID[0].length),
		name: NAMES[getRandomInt(NAMES.length)],
		color: COLORS[getRandomInt(COLORS.length)],
		emoji: EMOJIS[getRandomInt(EMOJIS.length)]
	};
}

const Town: React.FC = (): React.ReactElement => {
	const [userChar, setUserChar] = React.useState<CharacterType | null>(null);
	const [otherChars, setOtherChars] = React.useState<CharacterType[]>([]);

	React.useEffect(() => {
		let saved = localStorage.getItem('userCharacter');
		let userChar: CharacterType;
		if (saved) {
			userChar = JSON.parse(saved);
		} else {
			userChar = {
				row: getRandomInt(TOWN_GRID.length),
				col: getRandomInt(TOWN_GRID[0].length),
				name: NAMES[getRandomInt(NAMES.length)],
				color: COLORS[getRandomInt(COLORS.length)],
				emoji: EMOJIS[getRandomInt(EMOJIS.length)]
			};
			localStorage.setItem('userCharacter', JSON.stringify(userChar));
		}
		setUserChar(userChar);

		// Randomize NPCs on every load
		const npcs: CharacterType[] = [];
		for (let i = 0; i < 8; i++) {
			let row = getRandomInt(TOWN_GRID.length);
			let col = getRandomInt(TOWN_GRID[0].length);
			// Avoid placing on houses or roads or on user
			while (TOWN_GRID[row][col] !== 0 || (userChar && row === userChar.row && col === userChar.col)) {
				row = getRandomInt(TOWN_GRID.length);
				col = getRandomInt(TOWN_GRID[0].length);
			}
			npcs.push({
				row,
				col,
				name: NAMES[getRandomInt(NAMES.length)],
				color: COLORS[getRandomInt(COLORS.length)],
				emoji: EMOJIS[getRandomInt(EMOJIS.length)]
			});
		}
		setOtherChars(npcs);
	}, []);

	React.useEffect(() => {
		function handleKey(e: KeyboardEvent) {
			setUserChar((prev) => {
				if (!prev) return prev;
				let { row, col, ...rest } = prev;
				let newRow = row;
				let newCol = col;
				if (e.key === 'ArrowUp') newRow = Math.max(0, row - 1);
				if (e.key === 'ArrowDown') newRow = Math.min(TOWN_GRID.length - 1, row + 1);
				if (e.key === 'ArrowLeft') newCol = Math.max(0, col - 1);
				if (e.key === 'ArrowRight') newCol = Math.min(TOWN_GRID[0].length - 1, col + 1);
				// Prevent moving into house tiles
				if (TOWN_GRID[newRow][newCol] === 2) {
					return prev;
				}
				const updated = { ...rest, row: newRow, col: newCol } as CharacterType;
				localStorage.setItem('userCharacter', JSON.stringify(updated));
				return updated;
			});
		}
		window.addEventListener('keydown', handleKey);
		return () => window.removeEventListener('keydown', handleKey);
	}, []);

	 return (
	 	<div style={{
	 		position: 'relative',
	 		width: '100vw',
	 		height: '100vh',
	 		margin: 0,
	 		aspectRatio: `${TOWN_GRID[0].length} / ${TOWN_GRID.length}`,
	 		background: '#e0e0e0',
	 		border: 'none',
	 		overflow: 'hidden',
	 	}}>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: `repeat(${TOWN_GRID[0].length}, 1fr)`,
					gridTemplateRows: `repeat(${TOWN_GRID.length}, 1fr)`,
					width: '100%',
					height: '100%',
				}}
			>
				{TOWN_GRID.flat().map((cell, idx) => {
					if (cell === 2) return <House key={idx} />;
					if (cell === 1) return <Road key={idx} />;
					return <GrassPatch key={idx} />;
				})}
			</div>
			{/* Render user character */}
			{userChar && (
				<div
					style={{
						position: 'absolute',
						left: `calc(${userChar.col} / ${TOWN_GRID[0].length} * 100%)`,
						top: `calc(${userChar.row} / ${TOWN_GRID.length} * 100%)`,
						transform: 'translate(-50%, -50%)',
						zIndex: 3,
					}}
				>
					<CharacterAvatar name={userChar.name} color={userChar.color} emoji={userChar.emoji} />
				</div>
			)}
			{/* Render other characters */}
			{otherChars.map((char, idx) => (
				<div
					key={idx}
					style={{
						position: 'absolute',
						left: `calc(${char.col} / ${TOWN_GRID[0].length} * 100%)`,
						top: `calc(${char.row} / ${TOWN_GRID.length} * 100%)`,
						transform: 'translate(-50%, -50%)',
						zIndex: 2,
					}}
				>
					<CharacterAvatar name={char.name} color={char.color} emoji={char.emoji} />
				</div>
			))}
		</div>
	);
};

export default Town;
