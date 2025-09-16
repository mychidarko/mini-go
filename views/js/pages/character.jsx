// Character class for the mini town game

const NAMES = [
  "Alex", "Sam", "Jamie", "Taylor", "Jordan", "Morgan", "Casey", "Riley", "Drew", "Quinn"
];
const COLORS = [
  "#e57373", "#64b5f6", "#81c784", "#ffd54f", "#ba68c8", "#4db6ac", "#f06292", "#a1887f", "#90a4ae", "#ff8a65"
];
const EMOJIS = [
  "🙂", "😎", "🤓", "😃", "😇", "🥳", "😜", "🤠", "🧐", "😺"
];

export default class Character {
  constructor({ x, y, name, color, emoji } = {}) {
    this.x = x ?? 0;
    this.y = y ?? 0;
    this.name = name ?? NAMES[Math.floor(Math.random() * NAMES.length)];
    this.color = color ?? COLORS[Math.floor(Math.random() * COLORS.length)];
    this.emoji = emoji ?? EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  }

  static random(width, height, size = 32) {
    return new Character({
      x: Math.random() * (width - size),
      y: Math.random() * (height - size)
    });
  }
}

export { NAMES, COLORS, EMOJIS };
