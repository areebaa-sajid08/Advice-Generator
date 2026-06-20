function checkDecision() {
    let userAge = document.getElementById("age").value;
    let userMood = document.getElementById("mood").value.toLowerCase();
    let time1 = document.getElementById("time2").value.toLowerCase();
    let message = ""
    if (userAge <= 12) {
        message = "You are too young, Enjoy learning and Playing "
    } else if (userAge <= 17) {
        message = "This is the best time to build good habits and focus on study "
    } else if (userAge <= 25) {
        message = "Work on your skills and plan your future "
    } else if (userAge <= 40) {
        message = "Balance your work and personal life "
    } else {
        message = "Take care of your health and spend time with family "
    }

    if (userMood === "happy") {
        message += " Great! Use this energy to do something productive "
    } else if (userMood === "sad") {
        message += " It’s okay to feel sad sometimes. Take a deep breath and talk to someone "
    } else if (userMood === "stressed") {
        message += " You should take a short break and relax "
    } else {
        message += " Mood not recognized, please enter Happy, Sad or Stressed. "
    }

    if (time1 === "morning") {
        message += " Good Morning! This is the best time to study and plan your day "
    } else if (time1 === "evening") {
        message += " Good Evening! Relax a little and review what you learned today "
    } else {
        message += " Enter morning or evening correctly "
    }
    document.getElementById("result").innerHTML = message
}