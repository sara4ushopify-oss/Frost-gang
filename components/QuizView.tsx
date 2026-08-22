
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizViewProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  onCancel: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onComplete, onCancel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const current = questions[currentIndex];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === current.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(score);
    }
  };

  return (
    <div className="animate-fade-in space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onCancel} className="text-amber-900 hover:text-red-500 transition-colors">
          <i className="fa-solid fa-xmark text-2xl"></i>
        </button>
        <div className="flex items-center gap-4">
          <span className="bg-amber-100 px-3 py-1 rounded-full text-amber-800 text-sm font-bold">
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span className="bg-blue-100 px-3 py-1 rounded-full text-blue-800 text-sm font-bold">
            Score: {score}
          </span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-amber-100">
        <h2 className="text-2xl font-bold text-amber-900 mb-8 leading-relaxed">
          {current.question}
        </h2>

        <div className="grid gap-4">
          {current.options.map((opt, idx) => {
            let bgColor = 'bg-white border-amber-200 text-amber-900';
            let icon = 'fa-circle';
            
            if (isAnswered) {
              if (idx === current.correctAnswer) {
                bgColor = 'bg-green-100 border-green-500 text-green-800';
                icon = 'fa-circle-check';
              } else if (idx === selectedOption) {
                bgColor = 'bg-red-100 border-red-500 text-red-800';
                icon = 'fa-circle-xmark';
              } else {
                bgColor = 'bg-gray-50 border-gray-200 text-gray-400';
              }
            } else if (selectedOption === idx) {
              bgColor = 'bg-amber-100 border-amber-500 text-amber-900';
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleOptionClick(idx)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 flex items-center gap-4 group ${bgColor} ${!isAnswered ? 'hover:border-amber-400 hover:shadow-md active:scale-95' : ''}`}
              >
                <i className={`fa-solid ${icon} text-lg opacity-40 group-hover:opacity-100`}></i>
                <span className="text-lg font-medium">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && (
        <div className="animate-bounce-in bg-amber-50 p-6 rounded-2xl border-2 border-dashed border-amber-300">
          <div className="flex gap-4 items-start">
            <i className="fa-solid fa-lightbulb text-amber-400 text-xl mt-1"></i>
            <div>
              <p className="font-bold text-amber-900 mb-1">Did you know?</p>
              <p className="text-amber-800 text-sm leading-relaxed">{current.explanation}</p>
            </div>
          </div>
          <button
            onClick={nextQuestion}
            className="w-full mt-6 bg-amber-800 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-amber-700 transition-all flex justify-center items-center gap-2"
          >
            {currentIndex === questions.length - 1 ? 'See Results' : 'Next Challenge'}
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizView;
