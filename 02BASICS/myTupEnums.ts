const user: (string | number)[] = [1, "ef"];

const user2: [string, number, boolean] = ["ef", 1, false];

type User = [number, string];

const newUser: User = [112, "emergency@emergency.com"];
newUser[1] = "ef.com";
newUser.push("ewf", 123);




