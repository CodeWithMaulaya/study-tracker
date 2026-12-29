function countLong(sessions){
    let longSession = 0;
    for(const session of sessions){
        if(session >= 60){
        
            longSession += 1;
            
        }
    }
    return longSession;
}


console.log(countLong([45, 75, 30, 60]));