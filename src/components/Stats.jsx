import CountUp from "react-countup";

export default function Stats() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

        <div className="glass p-10 rounded-3xl">
          <h2 className="text-5xl font-bold text-cyan-400">
            <CountUp end={500} duration={4} />
            +
          </h2>
          <p className="mt-4 text-gray-400">Clients</p>
        </div>

        <div className="glass p-10 rounded-3xl">
          <h2 className="text-5xl font-bold text-cyan-400">
            <CountUp end={10000} duration={4} separator="," />
            +
          </h2>
          <p className="mt-4 text-gray-400">Placements</p>
        </div>

        <div className="glass p-10 rounded-3xl">
          <h2 className="text-5xl font-bold text-cyan-400">
            <CountUp end={50} duration={4} />
            +
          </h2>
          <p className="mt-4 text-gray-400">Recruiters</p>
        </div>

        <div className="glass p-10 rounded-3xl">
          <h2 className="text-5xl font-bold text-cyan-400">
            24/7
          </h2>
          <p className="mt-4 text-gray-400">Support</p>
        </div>

      </div>
    </section>
  );
}