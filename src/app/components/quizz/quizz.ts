import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import QuizzQuestions from "../../../assets/data/quizz_questions.json"

@Component({
  selector: 'app-quizz',
  templateUrl: './quizz.html',
  styleUrl: './quizz.css',
  imports: [CommonModule]
})

export class Quizz {
  title:string = ""

  questions:any 
  questionSelected:any

  answers:string[] = []
  answerSelected:string = ""

  questionIndex:number = 0
  questionMaxIndex:number = 0

  finished:boolean = false

  constructor() {}

  ngOnInit(): void {
    if(QuizzQuestions) {
      this.finished = false
      this.title = QuizzQuestions.title

      this.questions = QuizzQuestions.questions
      this.questionSelected = this.questions[this.questionIndex]

      this.questionIndex = 0
      this.questionMaxIndex = this.questions.length
    }
  }

  userChoose(value:string) {
    this.answers.push(value)
    this.nextStep()
    console.log(this.answers)
  }

  async nextStep() {
    this.questionIndex += 1

    if(this.questionMaxIndex > this.questionIndex){
      this.questionSelected = this.questions[this.questionIndex]
    } else {
      const finalAnswer:string = await this.checkResult(this.answers)
      this.finished = true
      this.answerSelected = QuizzQuestions.results[finalAnswer as keyof typeof QuizzQuestions.results]
      console.log(this.answers)
    }
  }

  async checkResult(answers:string[]){
    const result = answers.reduce((previous, current, i, arr) => {
      if(
        arr.filter(item => item === previous).length >
        arr.filter(item => item === current).length
      ) {
        return previous
      } else {
        return current
     }
    })
    
    return result
  }

  
}
