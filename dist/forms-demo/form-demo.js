//get form elements
let form = document.querySelector("form");
let usernameInput = document.querySelector("#username");
let dobInput = document.querySelector("#dob");
let emailInput = document.querySelector("#email");
let stateInput = document.querySelector("#state");
let cssInput = document.querySelector("#css");
let reactInput = document.querySelector("#react");
let nodeInput = document.querySelector("#node");
let usernameErrMsg = document.querySelector(".username-err");
let dobErrMsg = document.querySelector(".dob-err");
let emailErrMsg = document.querySelector(".email-err");
let stateErrMsg = document.querySelector(".state-err");
let formErrMessage = false;
//add event listener on form
form.addEventListener("submit", (e) => {
    e.preventDefault();
    //read values from inputs
    let username = usernameInput.value;
    let dob = dobInput.value;
    let email = emailInput.value;
    let state = stateInput.value;
    let css = cssInput.checked;
    let react = reactInput.checked;
    let node = nodeInput.checked;
    if (username === "") {
        usernameErrMsg.textContent = "Username is required";
        formErrMessage = true;
    }
    else {
        usernameErrMsg.textContent = '';
        formErrMessage = false;
    }
    if (dob === "") {
        dobErrMsg.textContent = "Date of birth is required";
        formErrMessage = true;
    }
    if (email === "") {
        emailErrMsg.textContent = "Email is required";
        formErrMessage = true;
    }
    if (state === "") {
        stateErrMsg.textContent = "State selection is required";
        formErrMessage = true;
    }
    if (formErrMessage != true) {
        console.log({ username, dob, email, state, css, react, node });
    }
});
export {};
