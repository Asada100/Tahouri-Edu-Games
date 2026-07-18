// =====================================
// Tahouri Edu Games
// Version 1.0
// بانک سوالات
// =====================================


// تعداد سوالات

const QUESTION_COUNT = 10;


// حداقل عدد

const MIN_NUMBER = 1;


// حداکثر عدد

const MAX_NUMBER = 100;



// آرایه سوال‌ها

let questions = [];



// ساخت سوال‌ها

function createQuestions(){

    questions = [];

    let usedNumbers = [];


    while(questions.length < QUESTION_COUNT){

        let randomNumber = Math.floor(

            Math.random() *

            (MAX_NUMBER - MIN_NUMBER + 1)

        ) + MIN_NUMBER;



        // جلوگیری از تکرار

        if(usedNumbers.includes(randomNumber)){

            continue;

        }



        usedNumbers.push(randomNumber);



        questions.push({

            number: randomNumber,

            answer:

            randomNumber % 2 === 0 ?

            "زوج"

            :

            "فرد"

        });

    }

}