/*
const user = {
  name: "Elliott",
  email: "ewf@gmail.com",
  isPaid: true,
}

function createUser({ name, email, isPaid }: { name: string, email: string, isPaid: boolean }) {
  // do something
}

createUser(user);
*/
////////////////////////////////
/*
type User = {
  name: string;
  email: string;
  isPaid: boolean;
}

function createNewUser(user: User) {
  // Do sometthing
}
*/
//////////////////////////////////

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  cardDetails?: number;
}

let myUser: User = {
  _id: "12345",
  name: "e",
  email: "ewf@gmail.com",
  isActive: false
}

myUser.email = "someone@gmail.com";
myUser._id = "98765";

type cardNumber = {
  cardNumber: string;
}
type CardName = {
  cardname: string;
}
type CardDate = {
  cardDate: string;
}

type cardDetails = cardNumber & CardName & CardDate & {
  CardCvv: number;
}



export { }