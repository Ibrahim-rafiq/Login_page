let main = document.querySelector(".main");
let main1 = document.querySelector(".main1");

let loginBtn = main.querySelector("button");
let changeBtn = main1.querySelector("button");

let loginInputs = main.querySelectorAll("input");
let changeInputs = main1.querySelectorAll("input");

let span = main.querySelector("span");

let loginEmail = localStorage.getItem("id");
let loginPassword = localStorage.getItem("password");

loginBtn.addEventListener("click", function () {
    if (loginInputs[0].value === "" || loginInputs[1].value === "") {
        alert("Please fill both fields");
    }
    else if (
        loginInputs[0].value === loginEmail &&
        loginInputs[1].value === loginPassword
    ) {
        alert("You already logged in");
    }
    else {
        alert("Login Successfully");
        localStorage.setItem("id", loginInputs[0].value);
        localStorage.setItem("password", loginInputs[1].value);
    }

    loginInputs[0].value = "";
    loginInputs[1].value = "";
});

span.addEventListener("click", function () {
    main.style.display = "none";
    main1.style.display = "flex";
});

changeBtn.addEventListener("click", function () {
    if (
        changeInputs[0].value === "" ||
        changeInputs[1].value === "" ||
        changeInputs[2].value === ""
    ) {
        alert("Please fill all fields");
    }

    else {
        alert("Password changed successfully");
        localStorage.setItem("password", changeInputs[2].value);
        main1.style.display = "none";
        main.style.display = "flex";
    }

    changeInputs[0].value = "";
    changeInputs[1].value = "";
    changeInputs[2].value = "";

});
