type Point = readonly [number, number]

const continents: Point[][] = [
  [
    [8, 9],
    [23, 6],
    [42, 7],
    [48, 12],
    [45, 17],
    [39, 18],
    [35, 24],
    [31, 27],
    [26, 25],
    [27, 20],
    [21, 18],
    [16, 16],
    [11, 13],
  ],
  [
    [48, 3],
    [57, 4],
    [59, 8],
    [54, 11],
    [48, 8],
  ],
  [
    [27, 26],
    [33, 26],
    [35, 29],
    [31, 31],
    [27, 29],
  ],
  [
    [31, 28],
    [39, 27],
    [43, 31],
    [42, 37],
    [38, 43],
    [33, 46],
    [28, 41],
    [28, 35],
    [30, 31],
  ],
  [
    [52, 10],
    [61, 8],
    [69, 9],
    [72, 14],
    [68, 18],
    [61, 19],
    [55, 17],
    [50, 14],
  ],
  [
    [51, 10],
    [54, 10],
    [55, 13],
    [52, 14],
  ],
  [
    [53, 20],
    [60, 18],
    [69, 19],
    [74, 24],
    [72, 32],
    [68, 38],
    [63, 43],
    [58, 39],
    [55, 32],
    [51, 25],
  ],
  [
    [73, 34],
    [75, 34],
    [75, 38],
    [73, 38],
  ],
  [
    [69, 7],
    [84, 5],
    [103, 6],
    [111, 10],
    [109, 16],
    [101, 20],
    [96, 23],
    [90, 22],
    [83, 25],
    [78, 21],
    [72, 20],
    [68, 14],
  ],
  [
    [106, 16],
    [109, 17],
    [111, 22],
    [108, 24],
    [105, 20],
  ],
  [
    [83, 27],
    [91, 27],
    [99, 25],
    [104, 28],
    [103, 32],
    [96, 34],
    [88, 32],
    [82, 31],
  ],
  [
    [92, 34],
    [101, 33],
    [108, 35],
    [110, 41],
    [104, 45],
    [96, 44],
    [91, 39],
  ],
  [
    [112, 39],
    [114, 40],
    [113, 44],
    [111, 42],
  ],
]

function containsPoint(polygon: Point[], x: number, y: number) {
  let inside = false
  for (
    let index = 0, previous = polygon.length - 1;
    index < polygon.length;
    previous = index, index += 1
  ) {
    const [currentX, currentY] = polygon[index]!
    const [previousX, previousY] = polygon[previous]!
    if (
      currentY > y !== previousY > y &&
      x <
        ((previousX - currentX) * (y - currentY)) / (previousY - currentY) +
          currentX
    ) {
      inside = !inside
    }
  }
  return inside
}

function createMapDots() {
  const dots: Point[] = []
  for (let y = 2; y < 47; y += 1) {
    for (let x = 4; x < 118; x += 1) {
      const pointX = x + 0.5
      const pointY = y + 0.5
      if (
        continents.some((polygon) => containsPoint(polygon, pointX, pointY))
      ) {
        dots.push([pointX, pointY])
      }
    }
  }
  return dots
}

const mapDots = createMapDots()

const worldMap = (
  <svg
    viewBox="0 0 120 48"
    role="img"
    aria-label="World map"
    className="h-auto w-full text-muted-foreground/50"
  >
    <g fill="currentColor">
      {mapDots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.22" />
      ))}
    </g>
  </svg>
)

export { worldMap }
