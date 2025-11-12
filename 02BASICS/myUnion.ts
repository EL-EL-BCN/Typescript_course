let score: number | string | boolean = 33;

score = 44;
score = "55";
score = false;

type User = {
  id: number;
  name: string;
}

type Admin = {
  id: number;
  userName: string;
}

let Elliott: User | Admin = { name: "elliott", id: 1234 };
Elliott = { userName: "ef", id: 1234 };

function getDbId(id: number | string) {
  // making some API calls
  console.log(`DB id is: ${id}`);
  if (typeof id === "string") {
    id.toLowerCase();
  }
}

const data: number[] = [1, 2, 3, "4"];

const data1: string[] = [1, 2, 3, "4"];

const data3: string[] | number[] = [1, 2, 3, "4"];

const data4: (string | number)[] = [1, 2, 3, "4"];

const data5: any[] = [1, 2, 3, "4"];


let pi: 3.14 = 3.14;
pi = 3.15;
pi = 3.145;

let seatAllotment: "aisle" | "middle" | "window";
seatAllotment = "aisle";
seatAllotment = "toilet";

