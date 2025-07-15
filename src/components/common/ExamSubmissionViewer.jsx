"use client";

import { useState, useEffect } from "react";
import { examSubmissionAPI, examQuestionAPI } from "../../api";
import {
  User,
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Award,
  Edit,
  Save,
  Loader2,
  AlertCircle,
} from "lucide-react";

const ExamSubmissionViewer = ({
  examId,
  studentId,
  onClose,
  onGradeUpdate,
}) => {
  const [studentAnswers, setStudentAnswers] = useState([]); // This will hold individual ExamSubmission records
  const [examDetails, setExamDetails] = useState(null);
  const [examQuestions, setExamQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingScore, setEditingScore] = useState({}); // { submissionId: score }
  const [editingFeedback, setEditingFeedback] = useState({}); // { submissionId: feedback }
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchSubmissionDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Fetch all individual submissions (answers) for this student and exam
        const submissionsResponse = await examSubmissionAPI.getAll({
          exam_id: examId,
          student_id: studentId,
        });
        const fetchedStudentAnswers = submissionsResponse.data;

        if (fetchedStudentAnswers.length === 0) {
          setError("No submissions found for this student on this exam.");
          setIsLoading(false);
          return;
        }

        // Extract exam details from the first submission (assuming all belong to the same exam)
        const firstSubmission = fetchedStudentAnswers[0];
        setExamDetails({
          id: firstSubmission.exam_id,
          name: firstSubmission.exam_name,
          submitted_at: firstSubmission.submitted_at,
          student_name: firstSubmission.student_name,
        });

        // Fetch all questions for the exam
        const questionsResponse = await examQuestionAPI.getByExam(examId);
        setExamQuestions(questionsResponse.data);

        // Map fetched answers to questions and initialize editing states
        const combinedAnswers = questionsResponse.data.map((question) => {
          const answer = fetchedStudentAnswers.find(
            (ans) => ans.question_id === question.id
          );
          return {
            question_id: question.id,
            question_text: question.question_text,
            question_type: question.question_type,
            answer_type: question.answer_type,
            options: question.options,
            correct_answer: question.correct_answer,
            question_media_url: question.question_media_url,
            points: question.points,
            // Properties from the ExamSubmission model (the student's answer)
            id: answer?.id, // This is the ExamSubmission ID (the answer record ID)
            answer_text: answer?.answer_text,
            answer_image_url: answer?.answer_image_url,
            score: answer?.score, // manual_score from backend
            feedback: answer?.feedback,
            status: answer?.status,
            graded: answer?.status === "graded",
          };
        });
        setStudentAnswers(combinedAnswers);
      } catch (err) {
        console.error("Failed to fetch submission details:", err);
        setError("Failed to load submission details. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    if (examId && studentId) {
      fetchSubmissionDetails();
    }
  }, [examId, studentId]);

  const handleScoreChange = (submissionId, newScore) => {
    setEditingScore((prev) => ({
      ...prev,
      [submissionId]: Math.max(0, Math.min(newScore, 100)), // Assuming max 100 points per question for simplicity
    }));
  };

  const handleFeedbackChange = (submissionId, newFeedback) => {
    setEditingFeedback((prev) => ({
      ...prev,
      [submissionId]: newFeedback,
    }));
  };

  const saveScore = async (submissionRecordId, questionPoints) => {
    setIsSaving(true);
    try {
      const newScore = editingScore[submissionRecordId];
      const newFeedback = editingFeedback[submissionRecordId] || "";

      if (newScore === undefined) {
        alert("Please enter a score before saving.");
        return;
      }

      // Call the backend API to update the specific ExamSubmission (answer) record
      await examSubmissionAPI.updateGrade(submissionRecordId, {
        score: newScore,
        feedback: newFeedback,
      });

      // Update local state to reflect the saved score and feedback
      setStudentAnswers((prevAnswers) =>
        prevAnswers.map((ans) =>
          ans.id === submissionRecordId
            ? {
                ...ans,
                score: newScore,
                feedback: newFeedback,
                status: "graded",
                graded: true,
              }
            : ans
        )
      );

      // Clear editing state for this submission
      setEditingScore((prev) => {
        const newState = { ...prev };
        delete newState[submissionRecordId];
        return newState;
      });
      setEditingFeedback((prev) => {
        const newState = { ...prev };
        delete newState[submissionRecordId];
        return newState;
      });

      if (onGradeUpdate) onGradeUpdate(); // Notify parent to refresh data
    } catch (err) {
      console.error("Failed to save score:", err);
      alert("Failed to save score. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading submission details...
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

  if (!examDetails || studentAnswers.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600">
        No exam details or answers found.
        <button
          onClick={onClose}
          className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          Close
        </button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "graded":
        return "bg-green-100 text-green-800";
      case "submitted":
        return "bg-blue-100 text-blue-800";
      case "pending_grading":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "graded":
        return <CheckCircle className="h-4 w-4" />;
      case "submitted":
        return <FileText className="h-4 w-4" />;
      case "pending_grading":
        return <Clock className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const totalPossiblePoints = studentAnswers.reduce(
    (sum, ans) => sum + ans.points,
    0
  );
  const totalObtainedPoints = studentAnswers.reduce(
    (sum, ans) => sum + (ans.score || 0),
    0
  );
  const overallScore =
    totalPossiblePoints > 0
      ? (totalObtainedPoints / totalPossiblePoints) * 100
      : 0;
  const overallStatus = studentAnswers.every((ans) => ans.graded)
    ? "graded"
    : "pending_grading";

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Exam Submission Details
        </h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <XCircle className="h-6 w-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-sm text-gray-700">
        <div className="flex items-center space-x-2">
          <User className="h-5 w-5 text-blue-500" />
          <span>
            Student:{" "}
            <span className="font-medium">
              {examDetails.student_name || "N/A"}
            </span>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-blue-500" />
          <span>
            Exam:{" "}
            <span className="font-medium">{examDetails.name || "N/A"}</span>
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-blue-500" />
          <span>
            Submitted On:{" "}
            {examDetails.submitted_at
              ? new Date(examDetails.submitted_at).toLocaleString()
              : "N/A"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Award className="h-5 w-5 text-blue-500" />
          <span>
            Overall Score:{" "}
            <span className="font-bold text-lg">
              {overallScore.toFixed(1)}%
            </span>{" "}
            ({totalObtainedPoints} / {totalPossiblePoints} points)
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {getStatusIcon(overallStatus)}
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
              overallStatus
            )}`}
          >
            Status: {overallStatus.replace("_", " ")}
          </span>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-gray-800 mb-4">Answers</h3>
      {studentAnswers.length === 0 ? (
        <p className="text-gray-500">No answers found for this submission.</p>
      ) : (
        <div className="space-y-6">
          {studentAnswers.map((answer, index) => {
            const isGradable =
              answer.answer_type === "text" ||
              answer.answer_type === "image_upload";
            const currentScore =
              editingScore?.[answer.id] !== undefined
                ? editingScore[answer.id]
                : answer.score;
            const currentFeedback =
              editingFeedback?.[answer.id] !== undefined
                ? editingFeedback[answer.id]
                : answer.feedback;

            return (
              <div
                key={answer.id}
                className="border border-gray-200 rounded-lg p-4 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-gray-800">
                    Question {index + 1} ({answer.points} pt
                    {answer.points > 1 ? "s" : ""})
                  </h4>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {answer.question_type}
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {answer.answer_type.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 mb-3 whitespace-pre-wrap">
                  {answer.question_text}
                </p>

                {answer.question_media_url && (
                  <div className="mb-3">
                    {answer.question_type === "image" ? (
                      <img
                        src={
                          "http://localhost:8000" + answer.question_media_url ||
                          "/placeholder.svg"
                        }
                        alt="Question media"
                        className="max-h-40 rounded-lg object-contain"
                      />
                    ) : answer.question_type === "video" ? (
                      <video controls className="max-h-40 rounded-lg">
                        <source
                          src={
                            "http://localhost:8000" + answer.question_media_url
                          }
                          type="video/mp4"
                        />
                      </video>
                    ) : null}
                  </div>
                )}

                {/* Student's Answer */}
                <div className="mt-4 p-3 rounded-lg bg-white border border-gray-100">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Student's Answer:
                  </p>
                  {answer ? (
                    <>
                      {answer.answer_type === "multiple_choice" && (
                        <p className="text-sm text-gray-700">
                          Selected Option:{" "}
                          <span className="font-semibold">
                            {
                              answer.options?.find(
                                (opt) => opt.id === answer.answer_text
                              )?.text
                            }
                          </span>
                        </p>
                      )}
                      {answer.answer_type === "text" && (
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                          {answer.answer_text || "No text answer provided."}
                        </p>
                      )}
                      {answer.answer_type === "image_upload" && (
                        <div>
                          {answer.answer_image_url ? (
                            <img
                              src={
                                "http://localhost:8000" +
                                  answer.answer_image_url ||
                                "/placeholder.svg" ||
                                "/placeholder.svg"
                              }
                              alt="Student's uploaded answer"
                              className="max-h-60 rounded-lg object-contain"
                            />
                          ) : (
                            <p className="text-sm text-gray-500">
                              No image uploaded.
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">
                      Student did not answer this question.
                    </p>
                  )}
                </div>

                {/* Correct Answer (for MC and Text) */}
                {(answer.answer_type === "multiple_choice" ||
                  answer.answer_type === "text") && (
                  <div className="mt-4 p-3 rounded-lg bg-green-50 border border-green-100">
                    <p className="text-sm font-medium text-green-700 mb-2">
                      Correct Answer:
                    </p>
                    {answer.answer_type === "multiple_choice" && (
                      <p className="text-sm text-green-800 font-semibold">
                        {
                          answer.options?.find(
                            (opt) => opt.id === answer.correct_answer
                          )?.text
                        }
                      </p>
                    )}
                    {answer.answer_type === "text" && (
                      <p className="text-sm text-green-800 whitespace-pre-wrap">
                        {answer.correct_answer || "No sample answer provided."}
                      </p>
                    )}
                  </div>
                )}

                {/* Grading Section */}
                <div className="mt-4 p-3 rounded-lg bg-purple-50 border border-purple-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-purple-700" />
                      <span className="text-sm font-medium text-purple-700">
                        Score for this question:
                      </span>
                      {editingScore?.[answer.id] !== undefined ? (
                        <input
                          type="number"
                          value={editingScore[answer.id]}
                          onChange={(e) =>
                            handleScoreChange(
                              answer.id,
                              Number.parseInt(e.target.value)
                            )
                          }
                          className="w-20 px-2 py-1 border border-purple-300 rounded-md text-sm"
                          min="0"
                          max={answer.points}
                        />
                      ) : (
                        <span className="text-lg font-bold text-purple-800">
                          {answer.score !== undefined ? answer.score : "N/A"}
                        </span>
                      )}
                      <span className="text-sm text-purple-700">
                        {" "}
                        / {answer.points} points
                      </span>
                    </div>
                    {isGradable &&
                      answer.id && ( // Only show grade button if it's a gradable question and we have a submission ID
                        <div>
                          {editingScore?.[answer.id] !== undefined ? (
                            <button
                              onClick={() =>
                                saveScore(answer.id, answer.points)
                              }
                              disabled={isSaving}
                              className="inline-flex items-center px-3 py-1.5 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {isSaving ? (
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                              ) : (
                                <Save className="h-4 w-4 mr-2" />
                              )}
                              Save
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingScore((prev) => ({
                                  ...prev,
                                  [answer.id]: answer.score || 0,
                                }));
                                setEditingFeedback((prev) => ({
                                  ...prev,
                                  [answer.id]: answer.feedback || "",
                                }));
                              }}
                              className="inline-flex items-center px-3 py-1.5 bg-purple-500 text-white rounded-md text-sm font-medium hover:bg-purple-600 transition-colors"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Grade
                            </button>
                          )}
                        </div>
                      )}
                  </div>
                  {editingScore?.[answer.id] !== undefined && (
                    <div className="mt-3">
                      <label
                        htmlFor={`feedback-${answer.id}`}
                        className="block text-sm font-medium text-purple-700 mb-1"
                      >
                        Feedback:
                      </label>
                      <textarea
                        id={`feedback-${answer.id}`}
                        value={currentFeedback}
                        onChange={(e) =>
                          handleFeedbackChange(answer.id, e.target.value)
                        }
                        rows="3"
                        className="w-full px-3 py-2 border border-purple-300 rounded-md text-sm focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Add feedback for the student..."
                      />
                    </div>
                  )}
                  {answer.feedback &&
                    editingScore?.[answer.id] === undefined && (
                      <div className="mt-3 p-2 bg-purple-100 rounded-md text-sm text-purple-800">
                        <span className="font-medium">Feedback:</span>{" "}
                        {answer.feedback}
                      </div>
                    )}
                </div>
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

export default ExamSubmissionViewer;
