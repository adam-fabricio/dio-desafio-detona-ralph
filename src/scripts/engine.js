const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    enemy: document.querySelector(".enemy"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
    lives: document.querySelector("#lives"),
  },
  values: {
    timerID: null,
    gameSpeed: 1000,
    hitPosition: 0,
    result: 0,
    currentTime: 60,
     
  },
  actions: {
    timerId: setInterval(countDown, 1000),
    moveEnemy: setInterval(randomSquare, 1000),
  }
};

function  countDown() {
  state.values.currentTime--;
  state.view.timeLeft.textContent = state.values.currentTime;

  if (state.values.currentTime <= 0) {
    clearInterval(state.actions.timerId);
    clearInterval(state.actions.moveEnemy);
    alert("Game Over! O seu resultado foi: " + state.values.result);
  }
}

function randomSquare(){
  state.view.squares.forEach((square) => {
    square.classList.remove("enemy");
  });

  let randomNumber = Math.floor(Math.random() * 9);
  let randomSquare = state.view.squares[randomNumber];

  randomSquare.classList.add("enemy");
  state.values.hitPosition = randomSquare.id;
}

function addListenerHitbox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      console.log(square.id, state.values.hitPosition);
      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
      }
    })
  });
}

function initialize() {
  addListenerHitbox();
}

initialize();
