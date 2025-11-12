interface User {
  readonly dbId: number,
  email: string,
  userId: number,
  googleId?: string,
  // startTrial: () => string
  startTrial(): string,
  getCoupon(couponName: string, value: number): number
}

interface User {
  githubToken: string
}

const elliott: User = {
  dbId: 2,
  email: "ewf@gmail.com",
  userId: 12345,
  startTrial: () => { return "trial started" },
  getCoupon: (name: "elliott10", off: 10) => { return 10 },
  githubToken: "1234"
};

interface Admin extends User {
  role: "admin" | "ta" | "learner"
}

const elliott2: Admin = {
  dbId: 2,
  email: "ewf@gmail.com",
  userId: 12345,
  startTrial: () => { return "trial started" },
  getCoupon: (name: "elliott10", off: 10) => { return 10 },
  githubToken: "1234",
  role: "admin"
};





