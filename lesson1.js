function addSession(total, minutes) {
  return total + minutes
}

let total = 0;
    total = addSession(total, 45);
    total = addSession(total, 75);


function toHours(minutes){
    return minutes/60;
}

function remaining(total, goal){
    return goal - total;
}


const studied = toHours(total);
const left = remaining(total, 180);

console.log(`Studied: ${studied} Hours`);
console.log(`Left: ${left} Minutes`);


function goalStatus(total, goal){
    if(total === goal){
        return "Goal reached";
    }else if(total >= goal){
        return "Extra time!";
    }else{
        return "Keep going";
    }
}
console.log(goalStatus(120, 180));
console.log(goalStatus(180, 180));
console.log(goalStatus(200, 180));