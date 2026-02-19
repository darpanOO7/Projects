let gamenum=25;
let usernum=prompt("Guess the game name: "); // give name
while(usernum!=gamenum){
    if(usernum!=gamenum){
        console.log("you entered wrong number please try again...");
    }else{
        console.log("you guessed the number correctly....");
    }
}