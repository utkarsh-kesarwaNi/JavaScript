// A Promise is an object representing the eventual completion (fulfillment) or failure (rejection) of an asynchronous operation,
// with immutable settlement and microtask-queued reaction handlers

const promiseOne = new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("Async call to DB or crytography task or network call");
    resolve();
  }, 1000);
});
promiseOne.then(function () {
  console.log("PromiseOne consumed");
});

new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("Async task 2");
    resolve();
  }, 2000);
}).then(() => {
  console.log("Async task 2 resolved");
});

const promiseThree = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve({ username: "kesu", email: "kesu@kesu.com" });
  }, 3000);
});
promiseThree.then(function (user) {
  console.log(user);
});

const promiseFour = new Promise(function (resolve, reject) {
  setTimeout(function () {
    let error = false;
    if (!error) {
      resolve({ username: "kesuDaDa", email: "kesu@kesuDaDa.com" });
    } else {
      reject(`Something went wrong - Promise four`);
    }
  }, 4000);
});
promiseFour
  .then((user) => {
    console.log(user);
    return user.username;
  })
  .then((username) => {
    console.log(username);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("The promise was either resolved or rejected");
  });

const promiseFive = new Promise(function (resolve, reject) {
  setTimeout(function () {
    let error = true;
    if (!error) {
      resolve(`Promise five resolved`);
    } else {
      reject(`Something went wrong - Promise five`);
    }
  }, 5000);
});
async function consumePromiseFive() {
  try {
    const response = await promiseFive;
    console.log(response);
  } catch (error) {
    console.log(error);
  }
}

consumePromiseFive();