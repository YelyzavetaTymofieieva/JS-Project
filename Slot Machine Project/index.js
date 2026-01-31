// 1. Deposit sdome money

const prompt = require("prompt-sync")();

const deposit = () => {
    while(true){
        const sumToDeposit = prompt("Enter the amount you want to deposit: ");
        // turn the string into a number
        const numberAmount = parseFloat(sumToDeposit);

        if (isNaN(numberAmount) || numberAmount<= 0){
            console.log("Invalid deposit amount, try again."); 
        } else{
            return numberAmount;

        }
    }

};

// 2. Determine the number of lines to bet on

const getNumberOfLines = () => {
    while (true){
        const numOfLines = prompt("Enter the number of lines to bet on (1-3): ");
        const numOfLinesInt = parseInt(numOfLines);

        if (isNaN(numOfLinesInt) || numOfLinesInt <=0 || numOfLinesInt > 3){
            console.log("Invalid number of lines, try again.");
        } else{
            return numOfLinesInt;
        } 

    }

};


// 3. Collect a bet amount

const getTotalBet = (balance, lines) => {
    while(true){
        const bet  = prompt("Enter the amount you want to bet on each line: ");
        const amountBet = parseFloat(bet);

        if (isNaN(amountBet) || amountBet <=0 || amountBet > balance / lines){
            console.log("Invalid bet amount, try again.");
        } else {
            return amountBet;
        }
    }
};

// 4. Spin the slot machine

const COLS = 3;
const ROWS = 3;

const SYMBOLS_COUNT = {
    A: 2,
    B: 4,
    C: 6,
    D: 8
}

const SYMBOLS_VALUES = {
    "A": 5, 
    "B": 4, 
    "C": 3,
    "D": 2
}

const spin = () => {
    const symbols = [];
    for (const[symbol, count] of Object.entries(SYMBOLS_COUNT)){
        for (let i = 0; i<count; i++){
            symbols.push(symbol);
        }
    }
    const reels = [];
    for(let i=0; i< COLS; i++){
        reels.push([]);
        const symbolsArray = [...symbols];
        for(let j=0; j<ROWS; j++){
            const randomIndex = Math.floor(Math.random()*symbolsArray.length);
            const selectedSymbol = symbolsArray[randomIndex];
            reels[i].push(selectedSymbol);
            symbolsArray.splice(randomIndex, 1);
        }
    }
    return reels;

    
};

const transpose = (reels) => {
    const rows = [];
    for (let i=0; i < ROWS; i ++){
        rows.push([]);
            for (let j=0; j<COLS; j++){
                rows[i].push(reels[j][i]);  
            }   
    }
    return rows;
};

/* Transpose example
reels = [
  ["A", "D", "C"],  // Column 0 (reel 0)
  ["B", "A", "D"],  // Column 1 (reel 1)
  ["C", "B", "A"]   // Column 2 (reel 2)
];

// Visualized as a grid:
//        COL 0   COL 1   COL 2
// ROW 0:   A   |   B   |   C
// ROW 1:   D   |   A   |   B
// ROW 2:   C   |   D   |   A

*/

const printRows =  (rows) => {
    for (const row of rows){
        let rowString = "";
        for (const[i, symbol] of row.entries()){
            rowString += symbol;
            if (i != row.length -1){
                rowString += " | ";
            }
        }
        console.log(rowString);
    }
};
   

// 5. Check if the user won

const getWinnings = (rows, bet,lines) => {
    let winnings = 0;
    
    for(let row = 0; row < lines; row++){
        const symbols = rows[row];
        let allSame = true;

        for (const symbol of symbols){
            if (symbol != symbols[0]){
                allSame = false;
                break;
            }
        }
        if (allSame){
            winnings += bet * SYMBOLS_VALUES[symbols[0]];
        }
    }
    return winnings;   
};

// 6. Play again

const game = () => {
    let balance = deposit();

    while(true){
        console.log('You have deposited: $' + balance);
        const numberOfLines = getNumberOfLines();
            const bet  = getTotalBet(balance, numberOfLines);
            balance -= bet * numberOfLines;
        console.log("You are betting $" + bet + " on each line.");
        const reels  =spin();
        const rows = transpose(reels);
        printRows(rows); 
        const winnings = getWinnings(rows, bet, numberOfLines);
        balance += winnings;
        console.log("You won, $" + winnings.toString());

        if (balance <= 0){
            console.log("You ran out of money!");
            break;
        }
        const playAgain = prompt("Do you want to play again? (y/n): ");
        if (playAgain === "n") break;

        else if (playAgain != "y" && playAgain!= "n"){
            console.log("Invalid input, exiting the game.");
            break;
        }
    }

};
game();



// Example of using entries() to get index and value from an array

/*
const row = ["A", "B", "C"];

row.entries()  // Returns an iterator of [index, value] pairs

// When you loop:
for (const [i, symbol] of row.entries()) {
  // Iteration 1: i = 0, symbol = "A"
  // Iteration 2: i = 1, symbol = "B"
  // Iteration 3: i = 2, symbol = "C"
}
*/