const process = [
  "Requirement Analysis",
  "Talent Screening",
  "Interview Process",
  "Onboarding",
];

export default function Process() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold">
          Hiring <span className="gradient-text">Process</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          {process.map((step, i) => (
            <div
              key={i}
              className="glass p-10 rounded-3xl relative"
            >
              <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                {i + 1}
              </div>

              <h3 className="mt-6 text-xl font-semibold">
                {step}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}