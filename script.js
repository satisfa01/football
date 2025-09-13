
 let question1 = {
    text: "Do you Like Football?",
    img:  "Pictures/photo-1579952363873-27f3bade9f55.jpeg",

    yes: {
      text: "Take The Crown, King",
      img: "Pictures/crown.jpg",
    },

    no: {
      text: "Do you want to watch football?",
      img:  "Pictures/want.webp",
      yes: {
        onlyYes: "Link..", 
        text: "Click the Link...",
        img:"Pictures/watch.webp",
        link: "https://www.youtube.com/watch?v=6HR4pEcXoQw" ,
      },
      no:{
        text: "Apni gaand mein ungli daal le...",
        img: "Pictures/gand.png",
        singleButton: {
        text: "Okey!",},
        no:{          
          link: "https://www.youtube.com/watch?v=6HR4pEcXoQw", 
          text: "Chup chap Football dekh MC..",
          img: "Pictures/chup.jpg",
          onlyYes: "link..",
    
        }
      }
    }
  }

  let currentQuestion = question1;
  let history = [];

  function answer(choice){

    if(currentQuestion[choice]){
      currentQuestion = currentQuestion[choice];
      document.getElementById("question-box").innerHTML = currentQuestion.text;
      document.getElementById("question-img").src= currentQuestion.img;

        let yesBtn = document.getElementById("yes-btn");
        let noBtn = document.getElementById("no-btn");
        yesBtn.style.display = "inline-block";
        noBtn.style.display = "inline-block";
        yesBtn.innerHTML = "Yes";
        noBtn.innerHTML = "No";

      if(currentQuestion.onlyYes){
        document.getElementById("yes-btn").innerHTML=currentQuestion.onlyYes;
        document.getElementById("no-btn").style.display="none";
      }

      if(currentQuestion.singleButton){
        yesBtn.style.display = "none"; 
        noBtn.innerHTML = currentQuestion.singleButton.text;
        noBtn.onclick = () => {
          currentQuestion = currentQuestion.singleButton;
          updateQuestionDisplay();
        };
      }
    }

  }
  function answer(choice) {
    if(currentQuestion[choice]) {
      history.push(currentQuestion); // save current before moving
      currentQuestion = currentQuestion[choice];
      updateQuestionDisplay();
    }
  }
  function goBack() {
    if(history.length > 0) {
      currentQuestion = history.pop(); // get last question
      updateQuestionDisplay();
    }
  }
  function updateQuestionDisplay() {
    document.getElementById("question-box").innerHTML = currentQuestion.text;
    document.getElementById("question-img").src = currentQuestion.img;

    let yesBtn = document.getElementById("yes-btn");
    let noBtn = document.getElementById("no-btn");

    yesBtn.style.display = currentQuestion.yes || currentQuestion.onlyYes ? "inline-block" : "none";
    noBtn.style.display = currentQuestion.no || currentQuestion.singleButton ? "inline-block" : "none";

    yesBtn.innerHTML = currentQuestion.onlyYes ? currentQuestion.onlyYes : "Yes";
    noBtn.innerHTML = currentQuestion.singleButton ? currentQuestion.singleButton.text : "No";

    // Set Yes button
    yesBtn.onclick = () => {
      if(currentQuestion.link){
        window.open(currentQuestion.link, "_blank");
      } else {
        answer("yes");
      }
    };

    // Set No button
    noBtn.onclick = () => {
      if(currentQuestion.link){
        window.open(currentQuestion.link, "_blank");
      } else {
        answer("no");
      }
    };

  }


  function home(){
    currentQuestion = question1;
    history = [];
    updateQuestionDisplay();
  }

