"use client";

import { useState, useEffect } from "react";
import { examAPI, examQuestionAPI } from "../../api";
import {
  Calendar,
  Clock,
  FileText,
  Users,
  BarChart3,
  CheckCircle,
  ImageIcon,
  X,
} from "lucide-react";

const ExamViewer = ({ examId, onClose }) => {
  const [examData, setExamData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!examId) {
      setError("No exam ID provided.");
      setIsLoading(false);
      return;
    }

    const fetchExamDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [examResponse, questionsResponse] = await Promise.all([
          examAPI.getById(examId),
          examQuestionAPI.getByExam(examId),
        ]);
        setExamData(examResponse.data);
        setQuestions(questionsResponse.data);
      } catch (err) {
        console.error("Failed to fetch exam details:", err);
        setError("Failed to load exam details. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchExamDetails();
  }, [examId]);

  if (isLoading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading exam details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">
        <p>{error}</p>
        <button
          onClick={onClose}
          className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Close
        </button>
      </div>
    );
  }

  if (!examData) {
    return (
      <div className="p-6 text-center text-gray-600">
        Exam not found.
        <button
          onClick={onClose}
          className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">{examData.name}</h2>
      </div>

      <p className="text-gray-600 mb-6">{examData.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-sm text-gray-700">
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-blue-500" />
          <span>
            Exam Date:{" "}
            {examData.exam_date
              ? new Date(examData.exam_date).toLocaleString()
              : "Not set"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="h-5 w-5 text-blue-500" />
          <span>Duration: {examData.duration} minutes</span>
        </div>
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-blue-500" />
          <span>Total Questions: {questions.length}</span>
        </div>
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-blue-500" />
          <span>
            Total Points: {questions.reduce((sum, q) => sum + q.points, 0)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-500" />
          <span>
            Allow Image Upload Answers:{" "}
            {examData.allow_image_upload ? "Yes" : "No"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-blue-500" />
          <span>Status: {examData.status}</span>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-800 mb-4">Questions</h3>
      {questions.length === 0 ? (
        <p className="text-gray-500">No questions available for this exam.</p>
      ) : (
        <div className="space-y-6">
          {questions.map((question, index) => {
            let optionsToRender = [];

            try {
              if (Array.isArray(question.options)) {
                optionsToRender = question.options;
              } else if (typeof question.options === "string") {
                const parsed = JSON.parse(question.options);
                optionsToRender = Array.isArray(parsed) ? parsed : [];
              } else if (
                typeof question.options === "object" &&
                question.options !== null
              ) {
                optionsToRender = Object.values(question.options);
              }
            } catch (e) {
              console.warn("Failed to parse options:", e);
              optionsToRender = [];
            }

              console.log("renderrrr", optionsToRender);
              console.log("questionss", question.options);
              
              
            return (
              <div
                key={question.id}
                className="border border-gray-200 rounded-lg p-4 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-gray-800">
                    Question {index + 1} ({question.points} pt
                    {question.points > 1 ? "s" : ""})
                  </h4>
                  <div className="flex items-center space-x-2 text-xs">
                    {question.question_type !== "text" && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {question.question_type}
                      </span>
                    )}
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {question.answer_type.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 mb-3 whitespace-pre-wrap">
                  {question.question_text}
                </p>

                {question.question_media_url && (
                  <div className="mb-3">
                    {question.question_type === "image" ? (
                      <img
                        src={
                          "http://localhost:8000" +
                            question.question_media_url || "/placeholder.svg"
                        }
                        alt="Question media"
                        className="max-h-40 rounded-lg object-contain"
                      />
                    ) : question.question_type === "video" ? (
                      <video controls className="max-h-40 rounded-lg">
                        <source
                          src={
                            "http://localhost:8000" +
                            question.question_media_url
                          }
                          type="video/mp4"
                        />
                      </video>
                    ) : null}
                  </div>
                )}


                
              {question.answer_type === "multiple_choice" && (
                <div className="space-y-2 mt-3">
                  {optionsToRender.length > 0 ? (
                    optionsToRender.map((option, optIndex) => {
                      const isCorrect =
                        question?.correct_answer?.toString() === option?.id?.toString();

                      return (
                        <div
                          key={`q-${question.id}-opt-${option.id ?? optIndex}`}
                          className={`flex items-center space-x-3 p-3 rounded-md border transition-all ${
                            isCorrect
                              ? "bg-green-50 border-green-400"
                              : "bg-white border-gray-200"
                          }`}
                        >
                          <span className="text-sm font-semibold text-gray-700 w-6">
                            {String.fromCharCode(65 + optIndex)})
                          </span>

                          <span className="text-sm text-gray-800 flex-1 break-words">
                            {option?.text || <em className="text-gray-400">[No text]</em>}
                          </span>

                          {option?.image_url && (
                            <div className="flex items-center ml-2">
                              <ImageIcon className="h-4 w-4 text-blue-500" />
                              <span className="text-xs text-gray-500 ml-1">(image)</span>
                            </div>
                          )}

                          {isCorrect && (
                            <CheckCircle className="h-5 w-5 text-green-600 ml-auto" />
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-gray-500">
                      No options available for this question.
                    </p>
                  )}
                </div>
              )}


                {question.answer_type === "text" && question.correct_answer && (
                  <div className="bg-gray-100 p-3 rounded mt-3">
                    <p className="text-sm font-medium text-gray-600">
                      Sample Answer:
                    </p>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {question.correct_answer}
                    </p>
                  </div>
                )}

                {question.answer_type === "image_upload" && (
                  <div className="bg-blue-50 p-3 rounded mt-3">
                    <p className="text-sm text-blue-700">
                      Students will upload an image as their answer (requires
                      manual grading).
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex justify-end mt-8">
        <button
          onClick={onClose}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ExamViewer;
