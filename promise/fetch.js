const apiURL = "https://api.github.com/users/utkarsh-kesarwaNi";

// fetch() function returns a Promise which is fulfilled with a Response object representing the server's response

fetch(apiURL)
  .then(function (response) {
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch(function (error) {
    console.log(error);
  })
  .finally(() => {
    console.log(`finally block - fetch`);
  });
