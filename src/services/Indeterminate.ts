export class Indeterminate {
  id: number | undefined
  min: number
  max: number
  delay: number
  watcher: Function

  constructor(
    watcher: Function,
    run: boolean = true,
    min: number = 0,
    max: number = 100,
    delay: number = 10
  ) {
    this.min = min
    this.max = max
    this.delay = delay
    this.watcher = watcher

    if (run) {
      this.run()
    }
  }

  run(): void {
    if (this.id) {
      return
    }

    let rightwardDirection = true
    let position = 0

    this.id = window.setInterval(() => {
      if (position >= this.max) {
        rightwardDirection = false
      }

      if (position <= this.min) {
        rightwardDirection = true
      }

      if (rightwardDirection) {
        position++
      } else {
        position--
      }

      this.watcher(position)
    }, this.delay)
  }

  remove(): void {
    window.clearInterval(this.id)
    this.id = undefined
  }
}
