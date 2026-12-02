"use client";

import { useState } from "react";

type Availability = {
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
};

export default function StudyPage() {
  const [className, setClassName] = useState("");
  const [studyFor, setStudyFor] = useState("");
  const [testDate, setTestDate] = useState("");
  const [testType, setTestType] = useState("Mixed");
  const [preparedness, setPreparedness] = useState("Somewhat prepared");

  const [availability, setAvailability] = useState<Availability>({
    Monday: "60",
    Tuesday: "60",
    Wednesday: "60",
    Thursday: "60",
    Friday: "60",
    Saturday: "60",
    Sunday: "60",
  });

  function updateAvailability(day: keyof Availability, value: string) {
    setAvailability((current) => ({
      ...current,
      [day]: value,
    }));
  }

  function createStudyPlan() {
    if (!className.trim()) {
      alert("Please enter your class.");
      return;
    }

    if (!studyFor.trim()) {
      alert("Please enter what you are studying for.");
      return;
    }

    if (!testDate) {
      alert("Please choose your test date.");
      return;
    }

    const totalMinutes = Object.values(availability).reduce(
      (total, minutes) => total + Number(minutes || 0),
      0
    );

    if (totalMinutes === 0) {
      alert("Please enter some available study time.");
      return;
    }

    const studyPlan = {
      className,
      studyFor,
      testDate,
      testType,
      preparedness,
      availability,
    };

    localStorage.setItem("studyPlan", JSON.stringify(studyPlan));

    window.location.href = "/plan";
  }

  const days = Object.keys(availability) as Array<keyof Availability>;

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

          <span className="text-sm text-slate-500">
            Build Your Study Plan
          </span>
        </div>
      </nav>

      <section className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-8 text-center">
          <p className="mb-2 font-semibold text-indigo-600">
            LET&apos;S BUILD YOUR PLAN
          </p>

          <h1 className="text-4xl font-bold">
            Tell us about your test
          </h1>

          <p className="mt-3 text-slate-600">
            StudyFlow will recommend when to study, how long to study,
            and which study methods fit your test.
          </p>
        </div>

        <div className="space-y-7 rounded-2xl border bg-white p-8 shadow-sm">

          <div>
            <label className="mb-2 block font-semibold">
              Class
            </label>

            <input
              type="text"
              value={className}
              onChange={(event) => setClassName(event.target.value)}
              placeholder="Example: Accounting 211"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              What are you studying for?
            </label>

            <input
              type="text"
              value={studyFor}
              onChange={(event) => setStudyFor(event.target.value)}
              placeholder="Example: Midterm Exam 2"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              When is your test?
            </label>

            <input
              type="date"
              value={testDate}
              onChange={(event) => setTestDate(event.target.value)}
              className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              What type of test is it?
            </label>

            <select
              value={testType}
              onChange={(event) => setTestType(event.target.value)}
              className="w-full rounded-xl border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Mixed">Mixed</option>
              <option value="Multiple Choice">
                Multiple Choice
              </option>
       <option value="Calculations / Problems">
                Calculations / Problems
              </option>
              <option value="Essay / Written">
                Essay / Written
              </option>
              <option value="Memorization Heavy">
                Memorization Heavy
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              How prepared do you feel?
            </label>

            <select
              value={preparedness}
              onChange={(event) => setPreparedness(event.target.value)}
              className="w-full rounded-xl border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Not prepared">
                Not prepared
              </option>

              <option value="Somewhat prepared">
                Somewhat prepared
              </option>

              <option value="Pretty prepared">
                Pretty prepared
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              How much time can you study each day?
            </label>

            <p className="mb-5 text-sm text-slate-500">
              Enter your available time in minutes. Enter 0 if you
              cannot study that day.
            </p>

            <div className="space-y-3">
              {days.map((day) => (
                <div
                  key={day}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
                >
                  <span className="font-medium">
                    {day}
                  </span>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="600"
                      value={availability[day]}
                      onChange={(event) =>
                        updateAvailability(day, event.target.value)
                      }
                      className="w-24 rounded-lg border bg-white px-3 py-2 text-right outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <span className="w-8 text-sm text-slate-500">
                      min
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-indigo-50 p-4">
            <p className="font-semibold text-indigo-900">
              What StudyFlow will do
            </p>

            <p className="mt-1 text-sm leading-6 text-indigo-800">
              Your plan will use your test type, preparation level,
              test date, and available time to recommend study
              sessions and study methods.
            </p>
          </div>

          <button
            type="button"
            onClick={createStudyPlan}
            className="w-full rounded-xl bg-indigo-600 py-4 text-lg font-semibold text-white hover:bg-indigo-700"
          >
            Create My Study Plan →
          </button>

        </div>
      </section>
    </main>
  );
}