/*
function addTwo(num: number) {
  return num + 2;
}
addTwo(5);
addTwo("5");
*/
///////////////////////////
/*
function getUpper(val: string) {
  return val.toUpperCase();
}
getUpper(5);
*/
//////////////////////////

function singUpUser(name: string, email: string, isPaid: boolean) {
  // do something
}

singUpUser("Elliott", "ewf@gmail", false);

////////////////////////

let loginUser = (name: string, email: string, isPaid: boolean = false) => {
  // do somerthing
}
loginUser("h", "h@h.com")

////////////////////////

function getValue(myVal: number): number {
  if (myVal > 5) {
    return true;
  }
  return "200 OK";
}

///////////////////////

// const heros = ["thor", "spiderman", "ironman"];
const heros = [1, 2, 3];

heros.map(hero => {
  return `hero is ${hero}`;
})

///////////////////////

function consoleError(errmsg: string): void {
  console.log(errmsg);
}

/////////////////////

function handleError(errmsg: string): never {
  throw new Error(errmsg);
}

export { }