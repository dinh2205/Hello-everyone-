const answers = document.querySelectorAll(".answer");
const questions = document.getElementById("question");
const nextBtn = document.getElementById("nextBtn");
const KQ = document.getElementById("KQ");

const quiz= [
    {
        question: "HTML là gì?",
        answers: [
            "Ngôn ngữ lập trình",
            "Ngôn ngữ đánh dấu",
            "Hệ điều hành",
            "Trình duyệt web"
        ],
        correct: "Ngôn ngữ đánh dấu"
    },

    {
        question: "CSS dùng để làm gì?",
        answers: [
            "Thiết kế giao diện",
            "Tạo cơ sở dữ liệu",
            "Quản lý mạng",
            "Lập trình game"
        ],
        correct: "Thiết kế giao diện"
    },

    {
        question: "JavaScript dùng để làm gì?",
        answers: [
            "Tạo hiệu ứng và xử lý",
            "Soạn thảo văn bản",
            "Vẽ hình",
            "Cài Windows"
        ],
        correct: "Tạo hiệu ứng và xử lý"
    }
];

let currentQuestion = 0;

loadQuestion();

let dachon = false;

function loadQuestion(){

let dachon = false;

questions.textContent = quiz[currentQuestion].question;

for(let i =0; i <answers.length; i++){
	answers[i].textContent = quiz[currentQuestion].answers[i];
	answers[i].disabled = false;
	answers[i].style.backgroundColor="";
}
KQ.textContent = "";
}

function checkAnswers(button){

dachon = true;
for( let i = 0;i< answers.length;i++){
	answers[i].disabled = true;
}

if(button.textContent === quiz[currentQuestion].correct){
	KQ.textContent = "Chính Xác!";
	KQ.style.color = "green";
	button.style.backgroundColor = "green";   
}else{
	KQ.textContent = "Sai Rồi!";
	KQ.style.color = "red";
	button.style.backgroundColor = "red";
}


}

nextBtn.addEventListener("click", function() {
	
if( dachon === false){
	alert("Vui lòng chọn một câu trả lời trước khi tiếp tục!");
	return;
}

currentQuestion++;

if(currentQuestion < quiz.length)
{
loadQuestion();
}else{
	KQ.textContent = "Bạn đã hoàn thành bài quiz!";
}
});


for(let i =0;i<answers.length;i++){
	
	answers[i].addEventListener("click", function(){
	checkAnswers(answers[i]);

});
}


