"use client";

import { useEffect, useState } from "react";

type Availability = {
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
};

type StudyPlan = {
  className: string;
  studyFor: string;
  testDate: string;
  testType: string;
  preparedness: string;
  availability: Availability;
};

type StudyMethod = {
  title: string;
  description: string;
};

export default function PlanPage() {
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedPlan = localStorage.getItem("studyPlan");

    if (savedPlan) {
      try {
        const parsedPlan: StudyPlan = JSON.parse(savedPlan);
        setPlan(parsedPlan);
      } catch {
        localStorage.removeItem("studyPlan");
      }
    }

    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">
          Building your StudyFlow plan...
        </p>
      </main>
    );
  }

  if (plan === null) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">
        <div className="max-w-md text-center bg-white border rounded-2xl p-10 shadow-sm">
          <h1 className="text-3xl font-bold">
            No study plan found
          </h1>

          <p className="text-slate-600 mt-3">
            Complete the StudyFlow setup first and we will build your plan.
          </p>

          <a
            href="/study"
            className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Build My Study Plan
          </a>
        </div>
      </main>
    );
  }

  return <StudyPlanResults plan={plan} />;
}

function StudyPlanResults({ plan }: { plan: StudyPlan }) {
  const activeDays = Object.entries(plan.availability).filter(
    ([, minutes]) => Number(minutes) > 0
  );

  const totalMinutes = activeDays.reduce(
    (total, [, minutes]) => total + Number(minutes),
    0
  );

  const totalHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  const today = new Date();
  const testDate = new Date(plan.testDate + "T23:59:59");

  const daysUntilTest = Math.max(
    0,
    Math.ceil(
      (testDate.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );

  function getStudyMethod(): StudyMethod {
    switch (plan.testType) {
      case "Calculations / Problems":
        return {
          title: "Practice Problems",
          description:
            "Spend most of your study time solving problems without looking at solutions. Check your work afterward, identify mistakes, and redo missed problems.",
        };

      case "Multiple Choice":
        return {
          title: "Active Recall + Practice Questions",
          description:
            "Recall material without notes, answer practice questions, and explain both why the correct answer is right and why the other choices are wrong.",
        };

      case "Essay / Written":
        return {
          title: "Recall + Written Practice",
          description:
            "Outline answers from memory, practice writing responses, and then compare your work with your class materials.",
        };

      case "Memorization Heavy":
        return {
          title: "Active Recall + Spaced Review",
          description:
            "Use flashcards or self-quizzing instead of only rereading. Return to difficult information during multiple study sessions.",
        };

      default:
        return {
          title: "Mixed Practice",
          description:
            "Combine active recall, practice questions, problem solving, and review of mistakes instead of relying only on rereading.",
        };
    }
  }

  function getSessionSteps(minutes: number): string[] {
    if (minutes <= 20) {
      return [
        "5 min: Recall important material without looking at your notes",
        `${Math.max(minutes - 10, 5)} min: Focus on your weakest material`,
        "5 min: Quick self-test",
      ];
    }

    if (minutes <= 30) {
      return [
        "5 min: Recall important material from memory",
        `${minutes - 10} min: Focused practice`,
        "5 min: Check mistakes and identify what to review next",
      ];
    }

    if (minutes <= 60) {
      return [
        "10 min: Active recall without notes",
        "25 min: Focused practice",
        "5 min: Short break",
        `${Math.max(minutes - 45, 10)} min: Practice difficult material`,
        "5 min: Review mistakes",
      ];
    }

    if (minutes <= 90) {
      return [
        "15 min: Active recall",
        "30 min: Focused practice",
        "5 min: Short break",
        "25 min: Work on weak areas",
        `${Math.max(minutes - 75, 10)} min: Self-test and review`,
      ];
    }

    const finalBlock = Math.max(minutes - 110, 15);

    return [
      "20 min: Active recall",
      "35 min: Focused practice",
      "10 min: Break",
      "35 min: Difficult or timed practice",
      "10 min: Break",
      `${finalBlock} min: Self-test and review mistakes`,
    ];
  }

  function getDayFocus(index: number): string {
    if (activeDays.length === 1) {
      return "Focused Review & Self-Test";
    }

    if (index === 0) {
      return plan.preparedness === "Not prepared"
        ? "Build Your Foundation"
        : "Identify Weak Areas";
    }

    if (index === activeDays.length - 1) {
      return "Final Review & Self-Test";
    }

    if (plan.preparedness === "Not prepared") {
      return "Learn & Practice";
    }

    if (plan.preparedness === "Pretty prepared") {
      return "Practice & Test Yourself";
    }

    return "Practice & Strengthen Weak Areas";
  }

  function getPreparationAdvice(): string {
    if (plan.preparedness === "Not prepared") {
      return "Start with the major ideas before worrying about small details. As you improve, spend more time practicing without notes.";
    }

    if (plan.preparedness === "Pretty prepared") {
      return "Spend less time reviewing and more time testing yourself under realistic conditions. Use mistakes to decide what deserves another review.";
    }

    return "Use a mix of review and practice. Focus extra time on material you cannot explain or complete without looking at your notes.";
  }

  const method = getStudyMethod();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <a
            href="/"
            className="text-2xl font-bold text-indigo-600"
          >
            StudyFlow
          </a>

          <a
            href="/study"
            className="font-semibold text-indigo-600"
          >
            Create New Plan
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <p className="font-semibold text-indigo-600">
          YOUR STUDYFLOW PLAN
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          {plan.studyFor}
        </h1>

        <p className="mt-2 text-xl text-slate-600">
          {plan.className}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Days Until Test
            </p>

            <p className="mt-1 text-3xl font-bold">
              {daysUntilTest}
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Available This Week
            </p>

            <p className="mt-1 text-3xl font-bold">
              {totalHours}h {remainingMinutes}m
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Study Days
            </p>

            <p className="mt-1 text-3xl font-bold">
              {activeDays.length}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-indigo-600 p-7 text-white">
          <p className="text-sm font-semibold text-indigo-200">
            RECOMMENDED STUDY METHOD
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            {method.title}
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-indigo-100">
            {method.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
              {plan.testType}
            </span>

            <span className="rounded-full bg-white/15 px-4 py-2 text-sm">
              {plan.preparedness}
            </span>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border bg-white p-6">
          <p className="text-sm font-semibold text-indigo-600">
            BASED ON YOUR PREPAREDNESS
          </p>

          <p className="mt-2 leading-7 text-slate-700">
            {getPreparationAdvice()}
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-3xl font-bold">
            Your Study Schedule
          </h2>

          <p className="mt-2 text-slate-600">
            Each available day is divided into focused study activities.
            Days with 0 minutes are automatically skipped.
          </p>

          <div className="mt-6 space-y-5">
            {activeDays.map(([day, minutes], index) => {
              const sessionMinutes = Number(minutes);
              const steps = getSessionSteps(sessionMinutes);

              return (
                <div
                  key={day}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-semibold text-indigo-600">
                        {day}
                      </p>

                      <h3 className="mt-1 text-xl font-bold">
                        {getDayFocus(index)}
                      </h3>
                    </div>

                    <div className="rounded-xl bg-indigo-50 px-4 py-2 font-semibold text-indigo-700">
                      {sessionMinutes} min
                    </div>
                  </div>

                  <div className="mt-5 space-y-2">
                    {steps.map((step, stepIndex) => (
                      <div
                        key={stepIndex}
                        className="flex gap-3 rounded-xl bg-slate-50 px-4 py-3"
                      >
                        <span className="font-bold text-indigo-600">
                          {stepIndex + 1}
                        </span>

                        <span>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border bg-white p-7">
          <h2 className="text-2xl font-bold">
            How to make your study time count
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-bold">
                Use active recall
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Close your notes and try to explain, solve, or recall
                the material before checking the answer.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-bold">
                Keep a mistake list
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Write down concepts and questions you miss. Start your
                next session with those weak areas.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-bold">
                Break up long sessions
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use short breaks during longer study blocks so that
                focused practice does not turn into passive studying.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <p className="font-bold">
                End by testing yourself
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Finish by answering questions, solving a problem, or
                explaining ideas without checking your materials.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href="/study"
            className="inline-block rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Build Another Plan
          </a>
        </div>
      </section>
    </main>
  );
}