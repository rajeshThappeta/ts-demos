//get form elements
let form = document.querySelector("form") as HTMLFormElement;
let usernameInput = document.querySelector("#username") as HTMLInputElement;
let dobInput = document.querySelector("#dob") as HTMLInputElement;
let emailInput = document.querySelector("#email") as HTMLInputElement;
let stateInput = document.querySelector("#state") as HTMLSelectElement;
let cssInput = document.querySelector("#css") as HTMLInputElement;
let reactInput = document.querySelector("#react") as HTMLInputElement;
let nodeInput = document.querySelector("#node") as HTMLInputElement;
let usernameErrMsg = document.querySelector(".username-err") as HTMLParagraphElement;
let dobErrMsg = document.querySelector(".dob-err") as HTMLParagraphElement;
let emailErrMsg = document.querySelector(".email-err") as HTMLParagraphElement;
let stateErrMsg = document.querySelector(".state-err") as HTMLParagraphElement;
let formErrMessage:boolean=false;

//add event listener on form
form.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  //read values from inputs
  let username = usernameInput.value;
  let dob = dobInput.value;
  let email = emailInput.value;
  let state = stateInput.value;
  let css=cssInput.checked;
  let react=reactInput.checked;
  let node=nodeInput.checked;

  if (username === "") {
    usernameErrMsg.textContent = "Username is required";
    formErrMessage=true
  }else{
    usernameErrMsg.textContent=''
    formErrMessage=false
  }
  if (dob === "") { 
    dobErrMsg.textContent = "Date of birth is required";
    formErrMessage=true
  }
  if (email === "") {
    emailErrMsg.textContent = "Email is required";
    formErrMessage=true
  }
  if (state === "") {
    stateErrMsg.textContent = "State selection is required";
    formErrMessage=true
  }

  if(formErrMessage!=true){
  console.log({ username, dob, email, state,css,react,node });

  }
});
