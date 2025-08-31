
        let coins = 10;
        
        let score = {
            Correct: 0,
            Wrong: 0
        };

        function confirmGamble() {
            //once you confirm, take away coin amnt
            const typeAmnt = document.querySelector('.js-gamble-input');
            let gamblAmnt = Number(typeAmnt.value);

            if (gamblAmnt > 0) {
                coins = coins - gamblAmnt;
            }

            document.querySelector('.coin-amnt').innerHTML = `You have ${coins} coins!`;
        }

        function flip(playerChoice) {
            const compMove = headsOrTails();
            let result = '';
            const typeAmnt = document.querySelector('.js-gamble-input');
            let gamblAmnt = Number(typeAmnt.value);
            
            if (playerChoice === 'heads') {
                if (compMove === 'heads') {
                    result = 'Correct'
                } else {
                    result = 'Try again'
                }
            } else if (playerChoice === 'tails') {
                if (compMove === 'tails') {
                    result = 'Correct'
                } else {
                    result = 'Try again'
                }
            }

            if (result === 'Correct') {
                score.Correct += 1;
                coins = coins + (gamblAmnt * 2);
            } else if (result === 'Try again') {
                score.Wrong += 1;
            }

            document.querySelector('.js-score').innerHTML = `Correct: ${score.Correct} Wrong: ${score.Wrong}`;

            document.querySelector('.coin-amnt').innerHTML = `You have ${coins} coins!`;

            typeAmnt.value = '';
        }

        function headsOrTails() {
            const randomNumb = Math.random();
            let compMove = '';

            if (randomNumb < 0.5) {
                compMove = 'heads';
            } else {
                compMove = 'tails';
            } 
            return compMove;

        }

        