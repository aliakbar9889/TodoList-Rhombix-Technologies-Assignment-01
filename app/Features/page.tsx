"use client"

export default function FeaturesPage() {
  return (
    <section id="features" className="min-h-screen bg-gray-900 text-white px-11 py-30">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-8">
          🚀 Todo App Features
        </h1>

        {/* Intro */}
        <p className="text-gray-300 text-center mb-10">
          This Todo Application helps users manage their daily tasks efficiently 
          with a simple and clean interface.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">➕ Add Task</h2>
            <p className="text-gray-300">
              Users can easily add new tasks using the input field. Each task is stored with a unique ID.
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">🗑 Delete Task</h2>
            <p className="text-gray-300">
              Users can remove any task instantly by clicking the delete button.
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">📄 Save as PDF</h2>
            <p className="text-gray-300">
              The app allows users to export all tasks into a PDF file using jsPDF.
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">🎯 Dynamic UI</h2>
            <p className="text-gray-300">
              The Save button only appears when tasks are available, improving UX.
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">⚡ Fast Performance</h2>
            <p className="text-gray-300">
              Built with React & Next.js for smooth and fast user interaction.
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2">🎨 Modern UI</h2>
            <p className="text-gray-300">
              Styled using Tailwind CSS with a clean and responsive design.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}