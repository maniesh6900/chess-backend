import { WebSocket } from "ws";
import {Chess} from "chess.js"
import { GAME_OVER, INIT_GAME, MOVE } from "./message";

export class Game {
        public player1: WebSocket;
        public player2: WebSocket;
        private board: Chess
        private startTime : Date;
        private count = 0;

    constructor(player1: WebSocket, player2: WebSocket){
        this.player1 = player1;
        this.player2 = player2;
        this.board = new Chess();
        this.startTime = new Date();
        this.count = 0;

        this.player1.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "white"
            }
        }))
        this.player2.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "black"
            }
        }))
    } 


    makeMove(socket : WebSocket, move: {from:string, to:string}){
        //validate here
        //is it this user move  
        //is the move validate
        // update the board
        //push  the move 
        // Chack if the game is over
        //send the update board to the player
 
        console.log(this.board.moves().length % 2)
        if(this.count % 2 === 0 && socket !== this.player1) {
            console.log("sent 1");
            return;
        }
            
        if(this.count % 2 === 1 && socket !== this.player2){
            console.log("sent 2");
            return;
            }
        console.log("before try catch ");
        try {
            this.board.move(move);
            console.log(move); 
            console.log("in try catch first");
        } catch (error) {
            return;
        }
        
        if(this.board.isGameOver()){
            console.log("in try catch second");
            this.player1.send(JSON.stringify({
                type: GAME_OVER,
                payload : {
                    winner : this.board.turn() === "w" ? "black" : "white"
                }
            }))
        return;
        }

        if(this.board.moves().length % 2 === 0){
            console.log("first move ");
            this.player2.send(JSON.stringify({
                type: MOVE,
                payload: move
            }))
        }else {
            console.log("second move");
            this.player1.send(JSON.stringify({
                type: MOVE,
                payload : move
            }))
        }
        this.count++;
    }   

}