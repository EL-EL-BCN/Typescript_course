/*
class User {
  public email: string;
  private name: string;
  readonly city: string = "Bcn";
  constructor(email: string, name: string) {
    this.email = email;
    this.name = name;
    this.city = this.city;
  }
}
*/

class User {
  protected _courseCount = 1;
  readonly city: string = "BCN";
  constructor(
    public email: string,
    public name: string,
    private userId: string
  ) { }

  private deleteToken() {
    console.log("Token deleted")
  }

  get getAppleEmail(): string {
    return `apple${this.email}`
  }
  get courseCount(): number {
    return this._courseCount
  }
  set courseCount(courseNum) {
    if (courseNum <= 1) {
      throw new Error("Course count should be more than 1")
    }
    this.courseCount = courseNum;
  }
}

class SubUser extends User {
  isFamily: Boolean = true;
  changeCourseCount() {
    this._courseCount = 4
  }

}

const elliott = new User("ewf@gmail.com", "Elliott", "12345");




