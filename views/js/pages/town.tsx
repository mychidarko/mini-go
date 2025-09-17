import * as React from 'react';
import House from './house';
import GrassPatch from './grass-patch';
import Road from './road';
import CharacterAvatar from './character';
import { TOWN_GRID as INITIAL_GRID, TILE_SIZE } from './townMap';

type CharacterType = {
  row: number;
  col: number;
  name: string;
  color: string;
  emoji: string;
};
type NpcType = CharacterType & { key: string };
const NAMES = [
  'Alex',
  'Sam',
  'Jamie',
  'Taylor',
  'Jordan',
  'Morgan',
  'Casey',
  'Riley',
  'Drew',
  'Quinn',
];
const COLORS = [
  '#e57373',
  '#64b5f6',
  '#81c784',
  '#ffd54f',
  '#ba68c8',
  '#4db6ac',
  '#f06292',
  '#a1887f',
  '#90a4ae',
  '#ff8a65',
];
const EMOJIS = ['🙂', '😎', '🤓', '😃', '😇', '🥳', '😜', '🤠', '🧐', '😺'];
function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}
const TrapTile: React.FC = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      background: '#f00',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5em',
    }}
  >
    💥
  </div>
);

const Town: React.FC = (): React.ReactElement => {
  const [grid, setGrid] = React.useState(() => INITIAL_GRID.map(row => [...row]));
  const [userChar, setUserChar] = React.useState<CharacterType | null>(null);
  const [otherChars, setOtherChars] = React.useState<NpcType[]>([]);
  const [collectedKeys, setCollectedKeys] = React.useState<string[]>([]);
  const [win, setWin] = React.useState(false);
  const [trapMessage, setTrapMessage] = React.useState<string | null>(null);
  const [pendingTrapTeleport, setPendingTrapTeleport] = React.useState<{
    name: string;
    color: string;
    emoji: string;
  } | null>(null);

  React.useEffect(() => {
    let saved = localStorage.getItem('userCharacter');
    let userChar: CharacterType;
    if (saved) {
      userChar = JSON.parse(saved);
    } else {
      userChar = {
  row: getRandomInt(grid.length),
  col: getRandomInt(grid[0].length),
        name: NAMES[getRandomInt(NAMES.length)],
        color: COLORS[getRandomInt(COLORS.length)],
        emoji: EMOJIS[getRandomInt(EMOJIS.length)],
      };
      localStorage.setItem('userCharacter', JSON.stringify(userChar));
    }
    setUserChar(userChar);

    // Randomize NPCs on every load, each with a key
    const npcs: NpcType[] = [];
    for (let i = 0; i < 8; i++) {
      let row = getRandomInt(grid.length);
      let col = getRandomInt(grid[0].length);
      while (
        grid[row][col] !== 0 ||
        (userChar && row === userChar.row && col === userChar.col)
      ) {
        row = getRandomInt(grid.length);
        col = getRandomInt(grid[0].length);
      }
      npcs.push({
        row,
        col,
        name: NAMES[getRandomInt(NAMES.length)],
        color: COLORS[getRandomInt(COLORS.length)],
        emoji: EMOJIS[getRandomInt(EMOJIS.length)],
        key: `Key${i + 1}`,
      });
    }
    setOtherChars(npcs);
    setCollectedKeys([]);
    setWin(false);
  }, []);

  React.useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (trapMessage) return;
      setUserChar((prev) => {
        if (!prev) return prev;
        const { row, col, name, color, emoji } = prev;
        let newRow = row;
        let newCol = col;
        if (e.key === 'ArrowUp') newRow = Math.max(0, row - 1);
        if (e.key === 'ArrowDown')
          newRow = Math.min(grid.length - 1, row + 1);
        if (e.key === 'ArrowLeft') newCol = Math.max(0, col - 1);
        if (e.key === 'ArrowRight')
          newCol = Math.min(grid[0].length - 1, col + 1);
        // Prevent moving into house tiles
        if (grid[newRow][newCol] === 2) {
          return prev;
        }
        // Trap logic: if stepping on trap, show message and teleport after 5 seconds
        if (grid[newRow][newCol] === 3) {
          setTrapMessage('💥 Trap! You lost a key and got teleported!');
          setCollectedKeys((keys) =>
            keys.length > 0 ? keys.slice(0, -1) : keys
          );
          setPendingTrapTeleport({ name, color, emoji });
          // Remove trap from grid (immutable update)
          setGrid(g => {
            const newGrid = g.map(row => [...row]);
            newGrid[newRow][newCol] = 0;
            return newGrid;
          });
          // Generate new NPC with a key at a random empty location
          let npcRow = getRandomInt(grid.length);
          let npcCol = getRandomInt(grid[0].length);
          while (
            grid[npcRow][npcCol] !== 0 ||
            (userChar && npcRow === userChar.row && npcCol === userChar.col)
          ) {
            npcRow = getRandomInt(grid.length);
            npcCol = getRandomInt(grid[0].length);
          }
          setOtherChars((npcs) => [
            ...npcs,
            {
              row: npcRow,
              col: npcCol,
              name: NAMES[getRandomInt(NAMES.length)],
              color: COLORS[getRandomInt(COLORS.length)],
              emoji: EMOJIS[getRandomInt(EMOJIS.length)],
              key: `Key${npcs.length + 1}`,
            },
          ]);
          return prev;
        }

        const updated = { row: newRow, col: newCol, name, color, emoji };
        localStorage.setItem('userCharacter', JSON.stringify(updated));
        // Check for NPC collision (collect key)
        setOtherChars((npcs) => {
          const found = npcs.find(
            (npc) => npc.row === newRow && npc.col === newCol
          );
          if (found && !collectedKeys.includes(found.key)) {
            setCollectedKeys((keys) => {
              const newKeys = [...keys, found.key];
              if (newKeys.length === npcs.length) setWin(true);
              return newKeys;
            });
            // Remove NPC from map
            return npcs.filter((npc) => npc.key !== found.key);
          }
          return npcs;
        });
        return updated;
      });
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [trapMessage, collectedKeys]);

  React.useEffect(() => {
    if (trapMessage && pendingTrapTeleport) {
      const timeout = setTimeout(() => {
        let tr = getRandomInt(grid.length);
        let tc = getRandomInt(grid[0].length);
        while (grid[tr][tc] !== 0) {
          tr = getRandomInt(grid.length);
          tc = getRandomInt(grid[0].length);
        }
        setUserChar({
          row: tr,
          col: tc,
          name: pendingTrapTeleport.name,
          color: pendingTrapTeleport.color,
          emoji: pendingTrapTeleport.emoji,
        });
        setTrapMessage(null);
        setPendingTrapTeleport(null);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [trapMessage, pendingTrapTeleport]);

  React.useEffect(() => {
    setWin(collectedKeys.length === otherChars.length && otherChars.length > 0);
  }, [collectedKeys, otherChars]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        margin: 0,
  aspectRatio: `${grid[0].length} / ${grid.length}`,
        background: '#e0e0e0',
        border: 'none',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
    gridTemplateColumns: `repeat(${grid[0].length}, 1fr)`,
    gridTemplateRows: `repeat(${grid.length}, 1fr)`,
          width: '100%',
          height: '100%',
        }}
      >
  {grid.flat().map((cell, idx) => {
          if (cell === 2) return <House key={idx} />;
          if (cell === 1) return <Road key={idx} />;
          if (cell === 3) return <TrapTile key={idx} />;
          return <GrassPatch key={idx} />;
        })}
      </div>
      {/* Render user character */}
      {userChar && (
        <div
          style={{
            position: 'absolute',
            left: `calc(${userChar.col} / ${grid[0].length} * 100%)`,
            top: `calc(${userChar.row} / ${grid.length} * 100%)`,
            transform: 'translate(-50%, -50%)',
            zIndex: 3,
          }}
        >
          <CharacterAvatar
            name={userChar.name}
            color={userChar.color}
            emoji={userChar.emoji}
          />
        </div>
      )}
      {/* Render NPCs with keys */}
      {otherChars.map((char, idx) => (
        <div
          key={char.key}
          style={{
            position: 'absolute',
            left: `calc(${char.col} / ${grid[0].length} * 100%)`,
            top: `calc(${char.row} / ${grid.length} * 100%)`,
            transform: 'translate(-50%, -50%)',
            zIndex: 2,
          }}
        >
          <CharacterAvatar
            name={char.name}
            color={char.color}
            emoji={char.emoji}
          />
          <span style={{ fontSize: '1.2em', marginLeft: 4 }}>🔑</span>
        </div>
      ))}
      {/* Show collected keys and win message */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          zIndex: 10,
          background: '#fff8',
          padding: 8,
          borderRadius: 8,
        }}
      >
        <div>Keys Collected: {collectedKeys.length} / 8</div>
        {collectedKeys.map((k) => (
          <span key={k} style={{ marginRight: 4 }}>
            🔑
          </span>
        ))}
        {win && (
          <div style={{ color: 'green', fontWeight: 'bold', marginTop: 8 }}>
            You Win! 🎉
          </div>
        )}
      </div>
      {/* Trap feedback overlay */}
      {trapMessage && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(255,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            fontSize: '2em',
            fontWeight: 'bold',
            color: '#fff',
            pointerEvents: 'auto',
            flexDirection: 'column',
          }}
        >
          {trapMessage}
          <div style={{ fontSize: '1em', marginTop: 16 }}>
            Click or press any key to continue
          </div>
        </div>
      )}
    </div>
  );
};

export default Town;
