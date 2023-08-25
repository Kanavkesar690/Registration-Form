const form = document.getElementById("registrationForm");
const outputBox = document.getElementById("outputBox");
const searchBar = document.getElementById("search-bar");
const account = document.getElementById("account-number");
const amount = document.getElementById("amount");
const newForm = document.getElementById("update");

let array = [];
let randomNumber = Math.random() * 100000000000000;
console.log(parseInt(randomNumber), "randowwwwmmm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let EmptyString = "";

  const formData = {
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    email: form.email.value,
    mobile: form.mobile.value,
    accountNumber: generateAccountNumber(),
    balance: form.balance.value,
    panCard: form.panCard.value,
    accountType: form.accountType.value,
    gender: form.gender.value,
    status: form.status.value,
  };

  array.push(formData);
  form.reset();
  function generateAccountNumber() {
    const min = 1000000000000000;
    const max = 9999999999999999;
    return String(Math.floor(Math.random() * (max - min + 1)) + min);
  }

  for (let index = 0; index < array.length; index++) {
    EmptyString += `<tr>
    <td>${array[index].firstName}</td>
    <td>${array[index].lastName}</td>
    <td>${array[index].email}</td>
    <td>${array[index].mobile}</td>
    <td>${array[index].accountNumber}</td>
    <td>${array[index].balance}</td>
    <td>${array[index].panCard}</td>
    <td>${array[index].accountType}</td>
    <td>${array[index].gender}</td>
    <td>${array[index].status}</td>


</tr>`;
  }
  document.getElementById("tablebody").innerHTML = EmptyString;
});

const searchFun = () => {
  let search = [];
  for (let index = 0; index < array.length; index++) {
    if (
      array[index].firstName
        .toLocaleLowerCase()
        .includes(searchBar.value.toLocaleLowerCase()) ||
      array[index].lastName.includes(searchBar.value) ||
      array[index].accountNumber.includes(searchBar.value)
    ) {
      search.push(array[index]);
    }
  }
  let EmptyString = "";
  for (let index = 0; index < search.length; index++) {
    EmptyString += `<tr>
        <td>${search[index].firstName}</td>
        <td>${search[index].lastName}</td>
        <td>${search[index].email}</td>
        <td>${search[index].mobile}</td>
        <td>${search[index].accountNumber}</td>
        <td>${search[index].balance}</td>
        <td>${search[index].accountType}</td>
        <td>${search[index].panCard}</td>
        <td>${search[index].gender}</td>
        <td>${search[index].status}</td>
    
    </tr>`;
  }

  document.getElementById("tablebody").innerHTML = EmptyString;
};

const updateBalance = () => {
  let newArr = [];
  let z = 0;
  let index;
  for (index = 0; index < array.length; index++) {
    if (array[index].accountNumber === account.value) {
      z = z + 1;
      break;
    }
  }
  if (parseInt(amount.value) < 0) {
    newArr.push(array[index]);
    alert("enter positive number");
  } else if (z == 1) {
    array[index].balance =
      parseInt(array[index].balance) + parseInt(amount.value);
    newArr.push(array[index]);
    alert("update");
  } else {
    newArr.push(array[index]);
    alert("no match");
  }

  //in first rray update the value
  let newString = "";
  for (let index = 0; index < newArr.length; index++) {
    newString += `<tr>
        <td>${newArr[index].firstName}</td>
        <td>${newArr[index].lastName}</td>
        <td>${newArr[index].email}</td>
        <td>${newArr[index].mobile}</td>
        <td>${newArr[index].accountNumber}</td>
        <td>${newArr[index].balance}</td>
        <td>${newArr[index].accountType}</td>
        <td>${newArr[index].panCard}</td>
        <td>${newArr[index].gender}</td>
        <td>${newArr[index].status}</td>
    
    </tr>`;
  }
  document.getElementById("tablebody").innerHTML = newString;
};
