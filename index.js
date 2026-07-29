let score = [45, 67, 89, 34, 90, 76, 54, 61];
let totalScore = 0;

for (i = 0; i < score.length; i++) {
    totalScore = totalScore + score[i];
}
let avg = Math.floor(totalScore/score.length)

function above50(mark){
    return mark >= 50
}
let passed = score.filter(above50)

function below50(mark){
    return mark < 50
}
let failed = score.filter(below50)

let highest = Math.max(...score)
let lowest = Math.min(...score)

if(avg >= 70){
    alert("Excellent Team Performance")   
}
else{
    alert("Team needs improvement")
}

document.write("Total players: " + score.length + "<br>")
document.write("Total score: " + totalScore + "<br>")
document.write("Average:" + avg + "<br>")
document.write("Highest score: " + highest + "<br>")
document.write("Lowest score" + lowest + "<br>")
document.write("Passes players: " + passed.length + "<br>")
document.write("Failed players" + failed.length + "<br>")