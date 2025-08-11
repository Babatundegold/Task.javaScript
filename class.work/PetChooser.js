let prompt = require('prompt-sync')();

function petChooser(){
	
let userInput = prompt("What's your favorite pet?")
	if(userInput == "Dog"){

	console.log("Woof Dogs are awesome!");

}else
{
	console.log("Cool choice, but i love Dogs")

}
}

	console.log(petChooser())