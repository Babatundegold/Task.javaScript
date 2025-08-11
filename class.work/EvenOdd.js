let prompt = require('prompt-sync')();

function checkNumber() {

    let number = prompt("Enter your nuber: ");

        if (number % 2 === 0) {
            console.log("${number} is an EVEN number");
        } else {
            console.log("${number} is an ODD number");
            
        }
    }

	checkNumber() 
