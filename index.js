// update discriptio of user "random users js await async concept"


async function getUser() {
  let response = await fetch("https://randomuser.me/api/?results=3");
  let data = await response.json();
  let users = data.results;

  try {
    users.forEach((userData, userNumber) => {
      newUser(userData, userNumber + 1);
    });
  } catch (error) {
    console.log(error);
  }
}
getUser();
document.querySelector(".refresh").addEventListener("click", () => {
  document.querySelectorAll(".user").forEach((ele) => {
    ele.remove();
  });
  getUser();
});
function newUser(userData, userNumber) {
  let user = document.createElement("div");
  user.classList = `user user${userNumber}`;
  console.log(user);
  // Profile image
  let img = document.createElement("img");
  img.src = userData.picture.large;
  img.alt = "Profile photo";

  // Name
  let name = document.createElement("p");
  name.classList.add("name");
  name.textContent = userData.name.first;

  // Age
  let age = document.createElement("p");
  age.classList.add("age");
  age.textContent = `age: `;

  let ageSpan = document.createElement("span");
  ageSpan.textContent = `${userData.dob.age}`;

  age.appendChild(ageSpan);

  // Email
  let email = document.createElement("p");
  email.classList.add("email");
  email.textContent = "email:";

  let emailSpan = document.createElement("span");
  emailSpan.textContent = `${userData.email}`;

  email.appendChild(emailSpan);

  // Append all elements to user
  user.append(img, name, age, email);

  // Append user to container
  document.querySelector(".container").appendChild(user);
}
