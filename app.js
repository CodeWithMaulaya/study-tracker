const totalText = document.querySelector("#total");


function totalMinutes(sessions){
    let total = 0;
    for(const session of sessions){
        total  += session.minutes;
    }

    return total;
}

const sessions = [{course: "MTH 202", minutes: 50}, {course: "MTH 788", minutes: 90}, {course: "CSC 112", minutes: 70}];

totalText.textContent = `Total: ${totalMinutes(sessions)} Minutes`;
