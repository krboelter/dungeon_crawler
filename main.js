const main_canvas = document.getElementById("main-canvas")
const context = main_canvas.getContext("2d")

class Scene {
  constructor() {
    this.world = {} // screen size, etc... input listeners??
    this.entities = {}
  }
}

class Entity {
  constructor(ctx, x, y, w, h) {
    this.position = { x, y }
    this.width = w
    this.height = h
    this.color = "white"
  }
}

class KinematicBody extends Entity {
  constructor(x, y, w, h) {
    super(x, y, w, h)
    this.velocity = { x: 0, y: 0 }
    this.speed = 3
    this.inputs = [] // up, down, left, right, etc
  }

  movement() {
    if (this.inputs.includes('up')) {
      this.velocity.y += this.speed
    }
  }

  handleInput(event) {
    this.inputs.push(event.key)
  }
}

class StaticBody extends Entity {
  constructor(x, y, w, h) {
    super(x, y, w, h)
  }
}

/* -- load -- */
function load() {
  const player = new KinematicBody(context, 10, 10, 10, 10)
  // when adding event listener - multiple events can be "up" - translate
}

/* -- update -- */
function update() {
}

/* -- draw -- */
function draw() {
}

/* -- main game loop -- */
let lastTime
let requiredElapsed = 1000 / 60 // desired interval is 60fps
requestAnimationFrame(run)

function run(now) {
  requestAnimationFrame(run)

  if (!lastTime) { lastTime = now }
  
  const elapsed = now - lastTime

  if (elapsed > requiredElapsed) {
    lastTime = now
  }

  update()
  draw()
}
