// Ek function banao jo 2 second baad "Hello World" print kare using async/await.
async function first() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Hello World");
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}
first();
// 1 se 5 tak numbers print karo, har number ke beech 1 second ka delay ho.
async function second() {
  try {
    let i;
    for (i = 1; i <= 5; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(i);
    }
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}
second();

// 3 tasks banao:
// Task 1 Complete
// Task 2 Complete
// Task 3 Complete
// Har task 1 second baad complete ho aur order maintain rahe.

const ab = (ms) => new Promise((resolve) => setTimeout(resolve, 1000));
async function third() {
  try {
    await ab(1000);
    console.log("task 1 Complete");
    await ab(1000);
    console.log("task 2 Complete");
    console.log();
    await ab(1000);
    console.log("task 3 Complete");
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}
third();

// Niche diye gaye steps ko async/await se sequence mein print karo:
// Boil Water
// Add Tea
// Add Sugar
// Tea Ready

const Tea = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function fourth() {
  try {
    await Tea(1000);
    console.log("Boil water");

    await Tea(3000);
    console.log("Add tea");
    await Tea(2000);
    console.log("Add sugar");
    await Tea(1000);
    console.log("tea ready");
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}
fourth();

// 5. Traffic Signal
// Traffic signal ke colors delay ke sath print karo:
// Red
// Yellow
// Green
// Har color ke baad 2 second ka gap ho.
const color = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function fivth() {
  try {
    await color(2000);
    console.log("red");
    await color(2000);
    console.log("yellow");
    await color(2000);
    console.log("green");
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}

fivth();

// 6. Student Routine
// Niche wali activities ko sequence mein print karo:
// Wake Up
// Breakfast
// Study
// Sleep
// Har step ke beech delay rakho.

const activity = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function sixth() {
  try {
    await activity(1000);
    console.log("Wake Up");
    await activity(2000);
    console.log("Breakfast");
    await activity(1000);
    console.log("Study");
    await activity(2000);
    console.log("Sleep");
  } catch (error) {
    console.log("koi masla a raha ha");
  }
}
sixth();
