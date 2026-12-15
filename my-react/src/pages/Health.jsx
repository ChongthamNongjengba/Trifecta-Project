import { useState } from "react";
import ChatAssistant from "../components/ChatAssistant";
import FormInput from "../components/FormInput";
import { Calculator } from "lucide-react";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  function calculate(e) {
    e.preventDefault();
    const errs = {};
    if (!(height >= 50 && height <= 250)) errs.height = "Enter a height between 50 and 250 cm";
    if (!(weight >= 10 && weight <= 300)) errs.weight = "Enter a weight between 10 and 300 kg";
    setErrors(errs);
    if (Object.keys(errs).length) return setResult(null);
    const m = Number(height) / 100;
    const bmi = Number(weight) / (m * m);
    const category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
    setResult({ bmi: bmi.toFixed(1), category });
  }

  return (
    <form
      onSubmit={calculate}
      className="bg-white rounded-xl p-5
               border border-solid border-gray-200
               flex flex-col gap-4"
    >

      <div className="flex items-center gap-2">
        <Calculator size={23} className="text-green-700" />

        <h3 className="text-lg font-semibold m-0">
          BMI Calculator
        </h3>
      </div>

      <FormInput
        label="Height (cm)"
        type="number"
        value={height}
        onChange={e => setHeight(e.target.value)}
        error={errors.height}
        className="w-full p-3 rounded-lg border
                 border-solid border-gray-300"
      />

      <FormInput
        label="Weight (kg)"
        type="number"
        value={weight}
        onChange={e => setWeight(e.target.value)}
        error={errors.weight}
        className="w-full p-3 rounded-lg border
                 border-solid border-gray-300"
      />

      <button
        type="submit"
        className="bg-green-700 text-white p-3
                 rounded-lg border-0 cursor-pointer
                 hover:bg-green-800"
      >
        Calculate BMI
      </button>

      {result && (
        <div className="bg-green-50 rounded-lg p-4 text-center">

          <p className="text-sm text-gray-500 m-0">
            Your BMI
          </p>

          <h2 className="text-3xl text-green-700 my-2">
            {result.bmi}
          </h2>

          <p className="m-0 font-semibold">
            {result.category}
          </p>

        </div>
      )}

      <small className="text-gray-500">
        BMI is a rough screening number, not a diagnosis.
      </small>

    </form>
  );
}

export default function Health() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr]
                gap-5 items-start">
      <ChatAssistant
        assistant="health"
        title="Health Assistant"
        subtitle="Ask about workouts, recovery, or everyday health questions."
        suggestions={["I want to start going to the gym", "How can I sleep better?", "Tips for recovering from sore muscles"]}
      />
      <BMI />
    </div>
  );
}
