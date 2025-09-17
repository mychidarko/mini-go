// Simple town map grid definition
// 0 = grass, 1 = road, 2 = house, 3 = tree
function randomInt(max: number) {
  return Math.floor(Math.random() * max);
}

// Generate a grid with a random but connected road network
export const TOWN_GRID = (() => {
  const rows = 40;
  const cols = 80;
  const grid: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));

  // Borders are roads
  for (let r = 0; r < rows; r++) {
    grid[r][0] = 1;
    grid[r][cols - 1] = 1;
  }
  for (let c = 0; c < cols; c++) {
    grid[0][c] = 1;
    grid[rows - 1][c] = 1;
  }

  // Place crossroads at regular intervals
  for (let r = 6; r < rows - 6; r += 12) {
    for (let c = 6; c < cols - 6; c += 12) {
      // Crossroad: horizontal and vertical roads crossing
      for (let i = -2; i <= 2; i++) {
        grid[r][c + i] = 1;
        grid[r + i][c] = 1;
      }
    }
  }

  // Add T-junctions along horizontal roads
  for (let r = 12; r < rows - 12; r += 12) {
    for (let c = 6; c < cols - 6; c += 12) {
      if (randomInt(2) === 0) {
        // T-junction up
        for (let i = 0; i <= 3; i++) grid[r - i][c] = 1;
      } else {
        // T-junction down
        for (let i = 0; i <= 3; i++) grid[r + i][c] = 1;
      }
    }
  }

  // Add T-junctions along vertical roads
  for (let c = 12; c < cols - 12; c += 12) {
    for (let r = 6; r < rows - 6; r += 12) {
      if (randomInt(2) === 0) {
        // T-junction left
        for (let i = 0; i <= 3; i++) grid[r][c - i] = 1;
      } else {
        // T-junction right
        for (let i = 0; i <= 3; i++) grid[r][c + i] = 1;
      }
    }
  }

  // Add some random branches for variety
  for (let i = 0; i < 10; i++) {
    let r = randomInt(rows - 10) + 5;
    let c = randomInt(cols - 10) + 5;
    for (let j = 0; j < randomInt(10) + 5; j++) {
      if (randomInt(2) === 0 && r < rows - 2) r++;
      else if (r > 2) r--;
      if (randomInt(2) === 0 && c < cols - 2) c++;
      else if (c > 2) c--;
      grid[r][c] = 1;
    }
  }

  // Random houses, but not on roads
  for (let rr = 1; rr < rows - 1; rr++) {
    for (let cc = 1; cc < cols - 1; cc++) {
      if (grid[rr][cc] === 0 && randomInt(35) === 0) {
        grid[rr][cc] = 2;
      }
    }
  }

  // Add some clusters of houses
  for (let rr = 8; rr < rows - 2; rr += 12) {
    for (let cc = 8; cc < cols - 2; cc += 18) {
      if (grid[rr][cc] === 0) grid[rr][cc] = 2;
      if (grid[rr+1][cc] === 0) grid[rr+1][cc] = 2;
      if (grid[rr][cc+1] === 0) grid[rr][cc+1] = 2;
    }
  }

  // Add traps (value 3) randomly, not on roads/houses
  for (let t = 0; t < 20; t++) {
    let tr = randomInt(rows);
    let tc = randomInt(cols);
    while (grid[tr][tc] !== 0) {
      tr = randomInt(rows);
      tc = randomInt(cols);
    }
    grid[tr][tc] = 3;
  }

  return grid;
})();

export const TILE_SIZE = 32;
