
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* SaaS Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-xl">
                VectorShift Studio
              </h1>
              <p className="text-slate-600 text-lg mt-2 font-semibold">AI Pipeline Builder</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-100 px-3 py-1 rounded-xl font-medium">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Live Preview
              </div>
              <SubmitButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
          {/* Node Library */}
          <aside className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-3xl p-8 shadow-2xl sticky top-32 h-fit">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                Node Library
              </h2>
              <PipelineToolbar />
            </div>
          </aside>

          {/* Canvas Area */}
          <section className="lg:col-span-3">
            <div className="bg-white/60 backdrop-blur-xl border-2 border-slate-200/40 rounded-3xl p-8 shadow-2xl min-h-[70vh]">
              <PipelineUI />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
