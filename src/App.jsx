import { ScissorsLineDashed } from "lucide-react";
import React from "react";

import RemoveBgPage from "./removebg";

const App = () => {
  return (
    <main>
      <header className="flex items-center justify-between py-2 px-7 bg-white border-b border-gray-300">
        <ScissorsLineDashed className="text-purple-500 size-6" />

        <button className="py-2 px-4 font-semibold text-white bg-purple-500 rounded text-sm">
          Login
        </button>
      </header>

      <section
        className="w-full max-w-5xl mx-auto my-10
      "
      >
        <div>
          <RemoveBgPage />
        </div>
      </section>
    </main>
  );
};

export default App;
