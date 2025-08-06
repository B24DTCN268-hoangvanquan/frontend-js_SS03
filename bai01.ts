type User = {
  username: string;
  age: number;
  job: string;
};

let username: string = "Alice";
let age: number = 25;
let job: string = "Developer";

function showInfo(username: string, age: number, job: string): void {
  console.log("Username:", username);
  console.log("Age:", age);
  console.log("Job:", job);
}

showInfo(username, age, job);