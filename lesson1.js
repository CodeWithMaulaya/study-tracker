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
console.log(`Left: ${left} Munites`);