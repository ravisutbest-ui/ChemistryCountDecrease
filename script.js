var score = 0
var stage = 1
var answer = undefined
var timings = [83, 103, 191, 220, 296, 324, 414, 442, 492, 521, 595, 624]
var answers = ['A', 'A', 'C', 'D', 'B', 'C']

function checkAnswer(answer) {
    correctAns = answers.shift()
    console.log(correctAns, answer)
    //validates answer given by button press 
    if (answer === correctAns) {

        //changes the result in the html file
        document.getElementById("result").innerText = "Correct!";
        score += 1;
    }

    else {
        document.getElementById("result").innerText = "Incorrect!";
    }
}

function getAnswer(ans) {
    if (ans != undefined)
    text = "current answer: " + ans
    answer = ans
    document.getElementById("currAns").innerText = text
}

function showWinner() {
    if (score > 3) {
        verdict = "YOU WIN";
        document.getElementById("win").style.display = "block";
        document.getElementById("win").muted = "false";
    }

    else if (score < 3) {
        verdict = "YOU LOSE";
        document.getElementById("lose").style.display = "block";
        document.getElementById("lose").muted = "false";
    }

    else {
        verdict = "ITS A TIE";
    }
    document.getElementById("result").innerText = verdict;
    
}

function advanceStage() {
    let video = document.getElementById("video");

    t = timings.shift();
    

    if (stage % 2 == 0) {
        let listener = () => checkTime(t, video, listener);
        video.addEventListener("timeupdate", listener);

        let buttons = document.getElementsByClassName("option");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].disabled = false;
            buttons[i].style.opacity = 1;
            
        }
        console.log(stage);
        answer = undefined
        document.getElementById("result").innerText = "";
    }

    else if (stage === 13) {
        showWinner();
        document.getElementById("gameSpace").style.display = "none";
    }

    else {
        let buttons = document.getElementsByClassName("option")
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].disabled = true;
            buttons[i].style.opacity = 0.5;

        }
        console.log(stage)

        let listener = () => checkTime(t, video, listener);
        video.addEventListener("timeupdate", listener);
    }
}

function checkTime(t, video, listener) {
    //checks if video has reached t seconds 
    if (video.currentTime >= t) {
        console.log(video.currentTime, "checkpoint!");
        video.removeEventListener("timeupdate", listener);
        stage ++;

        if (stage % 2 != 0) {
            checkAnswer(answer)
        }
        advanceStage(t)
    }
}

function startGame(button) {
    //removes startbutton
    button.parentElement.remove();
    let video = document.getElementById("video")

    //makes video and buttons visible
    document.getElementById("gameSpace").style.display = "block";
    video.muted = "false";

    advanceStage(video.currentTime)
    

}
