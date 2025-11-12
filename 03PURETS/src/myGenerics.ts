function identityOne(val: boolean | number): boolean | number {
  return val
}

function identityTwo(val: any): any {
  return val
}

function identityThree<Type>(val: Type): Type {
  return val
}

identityThree("3");

function identityFour<T>(val: T): T {
  return val
}

interface Bottle {
  brand: string,
  type: number
}

identityFour<Bottle>({ brand: "test", type: 3 })


//// Arays in generics

function getSearchProducts<T>(products: T[]): T {
  // Do some database operations
  return products[3];
}

const getModeSearchProducts = <T,>(products: T[]): T => {
  // Do some database operations
  const myIndex = 4
  return products[myIndex]
}

//// constraints in generics

function anotherFunction<T, U>(valOne: T, valTwo: U): object {
  return {
    valOne,
    valTwo
  }
}

anotherFunction(3, "4");


function anotherFunction2<T, U extends number>(valOne: T, valTwo: U): object {
  return {
    valOne,
    valTwo
  }
}

anotherFunction2(3, "4");

///// Interfaces in Generics

interface Database {
  comnnection: string,
  username: string,
  password: string
}

function databaseFunction<T, U extends Database>(valOne: T, valTwo: U): object {
  return {
    valOne,
    valTwo
  }
}

/////// Classes in Generics

interface Quiz {
  name: string,
  type: string
}

interface Course {
  name: string,
  author: string,
  subject: string
}

class Sellable<T> {
  public cart: T[] = []
  addToCart(product: T) {
    this.cart.push(product)
  }
}












