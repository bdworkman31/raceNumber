let raceNumber = Math.floor(Math.random() * 1000);

let regEarly = false;

let age = 0;

regEarly = false;
age = 21;

if(age >= 18 && regEarly){
    raceNumber += 10000;
}

if(age >= 18 && regEarly){
    console.log(`Hello, ${raceNumber}, you will race at 9:30 am.`)
}else if(age >= 18 && !regEarly){
    console.log('You will race at 11:00 am')
}else if(age < 18){
    console.log(`You, ${raceNumber}, will race at 12:30 pm.`)
}



