const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")

let snake = [
    { x: 100, y: 60 },
    { x: 120, y: 60 },
    { x: 140, y: 60 }
];
let delay=200;
let score=0;
let score_element= document.getElementById("score");
score_element.innerHTML=`score: ${score}`;
let foodX = null;
let foodY= null;
let restart=document.getElementById("restart");
let highScore=document.getElementById("high_score");
function food_generator(){
    let overlap ;
    
    do {
        overlap=false;
        foodX = Math.floor(Math.random() * 35) * 20;
        foodY = Math.floor(Math.random()*30)*20;
        for (const position of snake) {
            if(position.x ===foodX && position.y===foodY){
                overlap=true;
                break;
            }
        }
        
    } while (overlap);

    ctx.fillStyle= "#FB7185"
    ctx.fillRect(foodX,foodY,20,20);
    ctx.fillStyle = "#4ADE80";

}
food_generator();


let newx = null;
let newy = null;
let direction = "right";
let gameState ="running";
let next_direction = 'right';
document.addEventListener('keydown',(event)=>{
    if (event.key ===" " && gameState==="running"&&event.repeat===false) {
        clearInterval(game);
        gameState="paused";
        
    }
    else if(event.key ===" " && gameState==="paused"&&event.repeat===false){
        game=setInterval(game_update,delay);
        gameState="running"
        
    }
    if(gameState!=="running"){
        return;
    }
    switch(event.key){
        case "ArrowDown":
            if(direction!=="up"){
                
                next_direction = "down";
            }
            break;
        case "ArrowUp":
            if(direction!=="down"){

                next_direction = "up";
            }
            break;
        case "ArrowRight":
            if(direction!=="left"){

                next_direction = "right";
                
            }
            break;
        case "ArrowLeft":
            if(direction!=="right"){

                next_direction = "left";
            }
            break;
            
    }
    
});

function game_update(){
    let head = snake[snake.length - 1]; //stores the last element of snake 
    if(next_direction==="left"){

        
        newx = head.x - 20;
        newy = head.y; 
        
    }
    else if(next_direction==="right"){

        
        newx = head.x + 20;
        newy = head.y; 
        
    }
    else if(next_direction==="down"){

        
        newx = head.x;
        newy = head.y +20; 
        
    }
    else if(next_direction==="up"){

        
        newx = head.x;
        newy = head.y -20; 
        
    }
    snake.push({ x: newx, y: newy });//pushes new element in snake
    if(newx===foodX && newy===foodY){
        score +=10;
        let new_delay= Math.max(100, 200 - Math.floor(score / 50) * 20);
        if(new_delay!== delay){
            speed_increase(new_delay);
        }
        score_element.innerHTML=`Score: ${score} `;
        food_generator();
    }else{

        let oldtail=snake.shift(); //returns the value after deleting the first element of the array
        ctx.clearRect(oldtail.x, oldtail.y, 20, 20); //clear the blocks whose value is returned
    }
    if(newx < 0 ||newx>=canvas.width ||newy<0 || newy>= canvas.height){
        game_over(); 
        return;
    }
    for (let i = 0; i < (snake.length-1); i++) {
        
        if (newx === snake[i].x && newy === snake[i].y) {
             game_over();
             return;
            
        }
    }

    
   
    //fills all the blocks in the array
    for (const coordinate of snake) {

        ctx.fillRect(coordinate.x, coordinate.y, 20, 20);

    }
    direction=next_direction;


}
function speed_increase(new_delay){
 
    
    clearInterval(game)
    delay = new_delay;
    game = setInterval(game_update, delay);

    
}
function game_over(){
    console.log("collison detected!");
    clearInterval(game);
    restart.style.display="inline-block";
    let display_score=Number(localStorage.getItem("highScore"));
    if( score>display_score){

        localStorage.setItem("highScore",score);
        display_score=score;
    }
    highScore.style.display="inline-block";
    highScore.innerText=`High Score = ${display_score}`;
    gameState="gameover";
}
restart.addEventListener("click",restart_game);
function restart_game(){
    clearInterval(game);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    snake=[
    { x: 100, y: 60 },
    { x: 120, y: 60 },
    { x: 140, y: 60 }
    ];
    direction="right";
    next_direction="right";
    delay=200;
    score=0;
    score_element.innerHTML=`Score: ${score} `;
    food_generator();
    restart.style.display="none";
    highScore.style.display="none";
    game = setInterval(game_update, delay);
    gameState="running";
}

let game=setInterval(game_update,delay);
