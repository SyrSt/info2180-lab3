// tic-tac-toe.js
window.addEventListener('DOMContentLoaded', () => {
  const squares = Array.from(document.querySelectorAll('#board div'));
  const status = document.getElementById('status');
  const newGameBtn = document.querySelector('.controls .btn');

  const initialStatusText = status.textContent; // Save the initial message
  let currentPlayer = 'X';
  let gameOver = false;

  // Helper: Apply hover style depending on current player
  function applyHoverStyle(square, player) {
    if (square.textContent !== '') return; // Only for empty squares
    square.classList.add('hover');
    if (player === 'X') {
      square.style.background = getComputedStyle(document.documentElement).getPropertyValue('--lighterBlue') || '#32ABE1';
      square.style.color = 'white';
    } else { // 'O'
      square.style.background = getComputedStyle(document.documentElement).getPropertyValue('--coral') || '#E57996';
      square.style.color = 'white';
    }
    square.style.cursor = 'pointer';
  }

  // Remove hover style
  function clearHoverStyle(square) {
    square.classList.remove('hover');
    square.style.background = '';
    square.style.color = '';
    square.style.cursor = '';
  }

  // Check for a winner
  function checkWinner(player) {
    const board = squares.map(sq => sq.textContent);
    const winPatterns = [
      [0,1,2],[3,4,5],[6,7,8], // rows
      [0,3,6],[1,4,7],[2,5,8], // columns
      [0,4,8],[2,4,6]          // diagonals
    ];
    return winPatterns.some(pattern =>
      pattern.every(index => board[index] === player)
    );
  }

  // Reset the game
  function resetGame() {
    squares.forEach(sq => {
      sq.textContent = '';
      sq.classList.remove('X', 'O', 'hover');
      sq.style.background = '';
      sq.style.color = '';
      sq.style.cursor = '';
    });
    status.textContent = initialStatusText;
    status.classList.remove('you-won');
    currentPlayer = 'X';
    gameOver = false;
  }

  // Event listeners for each square
  squares.forEach(square => {
    square.classList.add('square');

    square.addEventListener('mouseenter', () => {
      if (!gameOver) applyHoverStyle(square, currentPlayer);
    });

    square.addEventListener('mouseleave', () => {
      clearHoverStyle(square);
    });

    square.addEventListener('click', () => {
      if (gameOver || square.textContent !== '') return; // Prevent cheating or playing after game over

      square.textContent = currentPlayer;
      square.classList.add(currentPlayer);
      clearHoverStyle(square);

      if (checkWinner(currentPlayer)) {
        status.textContent = `Congratulations! ${currentPlayer} is the Winner!`;
        status.classList.add('you-won');
        gameOver = true;
        return;
      }

      if (squares.every(sq => sq.textContent !== '')) {
        status.textContent = 'Cat\'s game! It\'s a draw.';
        gameOver = true;
        return;
      }

      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    });
  });

  // New Game button
  newGameBtn.addEventListener('click', resetGame);
});
