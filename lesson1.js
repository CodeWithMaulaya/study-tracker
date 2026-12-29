function addSession(total, minutes){
  return total + minutes
}


function toHours(minutes){
    return minutes/60;
}

function remaining(total, goal){
    return goal - total;
}


function goalStatus(total, goal){
    if(total === goal){
        return "Goal reached";
    }else if(total >= goal){
        return "Extra time!";
    }else{
        return "Keep going";
    }
}


function totalMinutes(sessions){
    let total = 0 ;

    for(const session of sessions){
        total = addSession(total, session.minutes);
    }
    return total;
}
const sessions = [{course: "CSC 331", minutes: 30}, {course: "MTH 311", minutes: 80}, {course: "ITC 301", minutes: 50}, {course: "CSC 331", minutes: 40}]
const weekTotal = totalMinutes(sessions);

console.log(`Studied: ${toHours(weekTotal).toFixed(1)} Hours`)
console.log(goalStatus(weekTotal, 180))

if(weekTotal < 180){
    console.log(`Left: ${remaining(weekTotal, 180)} Minutes`);
}




for(const sess of sessions){
    console.log(`${sess.course}: ${sess.minutes} Minutes`)
}