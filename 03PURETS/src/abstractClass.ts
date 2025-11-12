abstract class TakePhoto {
  constructor(
    public cameraMode: string,
    public filter: string
  ) { }
  abstract getSepia(): void
  getReelTime(): number {
    // do some complex calculation
    return 8
  }
}

class Instagram2 extends TakePhoto {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number,
  ) {
    super(cameraMode, filter)
  }
  getSepia(): void {
    console.log("Sepia")
  }
}

const ell = new TakePhoto("test", "test")

const elli = new Instagram("test", "test", 3)