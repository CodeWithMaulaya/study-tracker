const totalText = document.querySelector("#total");
const list = document.querySelector("#list");


function totalMinutes(sessions){
    let total = 0;
    for(const session of sessions){
        total  += session.minutes;
    }

    return total;
}

function showSessions(){
    list.textContent = "";

    for(const session of sessions){
        const li = document.createElement('li');
        li.textContent =`${session.course}: ${session.minutes} Minutes`
        list.appendChild(li);
    }
   
    
}


const sessions = [{course: "MTH 202", minutes: 50}, {course: "MTH 788", minutes: 90}, {course: "CSC 112", minutes: 70}];

function showTotal(){
    totalText.textContent = `Total: ${totalMinutes(sessions)} Minutes`;
}



const form = document.querySelector("#form");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the page reloading
  console.log(document.querySelector("#course").value);

  const courseName = document.querySelector('#course').value;
  const courseMinutes = document.querySelector('#minutes').value;

  sessions.push({course: courseName, minutes: Number(courseMinutes)})

  showTotal();
  showSessions();
});


showSessions();
showTotal();

 