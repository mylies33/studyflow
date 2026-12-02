export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      <nav className="flex items-center justify-between px-8 py-5 bg-white border-b">
        <h1 className="text-2xl font-bold text-indigo-600">
          StudyFlow
        </h1>

       <a
  href="/study"
  className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
>
  Get Started
</a>
      </nav>

      <section className="max-w-5xl mx-auto px-6 py-24 text-center">

        <p className="text-indigo-600 font-semibold mb-4">
          YOUR STUDIES, ORGANIZED
        </p>

        <h2 className="text-5xl font-bold text-slate-900">
          Turn deadlines into a study plan
          <span className="text-indigo-600"> you can actually follow.</span>
        </h2>

        <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
          StudyFlow helps students organize assignments, manage deadlines,
          and break big exams and projects into manageable study sessions.
        </p>

       <a
  href="/study"
  className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg"
>
  Build My Study Plan
</a>

      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">
              Add Your Classes
            </h3>
            <p className="text-slate-600">
              Keep assignments, exams, and projects organized by class.
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-4">📅</div>
            <h3 className="text-xl font-bold mb-2">
              Enter Deadlines
            </h3>
            <p className="text-slate-600">
              Tell StudyFlow what is due and how much work you expect.
            </p>
          </div>

          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="text-3xl mb-4">✓</div>
            <h3 className="text-xl font-bold mb-2">
              Follow Your Plan
            </h3>
            <p className="text-slate-600">
              Turn large assignments into smaller daily study sessions.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}