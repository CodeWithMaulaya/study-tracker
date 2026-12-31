const totalText = document.querySelector("#total");


function totalMinutes(sessions){
    let total = 0;
    for(const session of sessions){
        total  += session.minutes;
    }

    return total;
}

const sessions = [{course: "MTH 202", minutes: 50}, {course: "MTH 788", minutes: 90}, {course: "CSC 112", minutes: 70}];

function showTotal(){
    totalText.textContent = `Total: ${totalMinutes(sessions)} Minutes`;
}

showTotal();



const form = document.querySelector("#form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the page reloading
  console.log(document.querySelector("#course").value);

  const courseName = document.querySelector('#course').value;
  const courseMinutes = document.querySelector('#minutes').value;

  sessions.push({course: courseName, minutes: Number(courseMinutes)})

  showTotal();
});

 