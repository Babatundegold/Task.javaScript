let prompt = require('prompt-sync')();


function MltipleOf3(){
	for(number = 1; number <= 15;){
let number = prompt("Enter multiple of 3: ")
number++;
	if(number ** 3 == 0){
	console.log("Number is multiple of 3")	

}else 
{
	console.log("Nice try,guess again!")	

}
}
}	


	MltipleOf3()