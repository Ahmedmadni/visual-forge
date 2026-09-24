import { useState } from "react";

const seed = [
  { id: "M1", label: "خالي من المكسرات", remaining: 38, temperature: 67 },
  { id: "M2", label: "وجبة نباتية", remaining: 21, temperature: 64 },
  { id: "M3", label: "قليل الصوديوم", remaining: 12, temperature: 63 },
];

export function MealServiceAllergenBoard() {
  const [meals, setMeals] = useState(seed);
  const [message, setMessage] = useState("71 حصة موثقة في موجة العشاء.");
  const serve = (id: string) =>
    setMeals((current) =>
      current.map((meal) => {
        if (meal.id !== id) return meal;
        const remaining = Math.max(0, meal.remaining - 1);
        setMessage(`صُرفت حصة ${meal.label}؛ المتبقي ${remaining}.`);
        return { ...meal, remaining };
      }),
    );
  return (
    <div
      data-fabrik-preview="verified:emergency-shelter-operations:meal-service-allergen-board"
      dir="rtl"
      role="region"
      aria-label="لوحة وجبات وحساسيات"
      className="rounded-none border-4 border-black bg-yellow-300 p-4 text-black motion-reduce:animate-none"
    >
      <header className="grid gap-2 border-b-4 border-black pb-3 sm:grid-cols-[1fr_auto]">
        <div>
          <span className="font-mono text-sm">DINNER WAVE · 18:30</span>
          <h2 className="text-3xl font-black">صرف آمن للحصص</h2>
        </div>
        <output aria-live="polite" className="self-center bg-black p-3 font-bold text-yellow-300">
          {message}
        </output>
      </header>
      <table className="mt-4 w-full border-collapse text-right">
        <thead>
          <tr>
            <th className="p-2">الفئة</th>
            <th>الحرارة</th>
            <th>المتبقي</th>
            <th>
              <span className="sr-only">إجراء</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {meals.map((meal) => (
            <tr key={meal.id} className="border-t-2 border-black">
              <td className="p-2 font-black">
                {meal.label}
                <small className="block font-normal">وعاء منفصل · {meal.id}</small>
              </td>
              <td>{meal.temperature}°</td>
              <td>{meal.remaining}</td>
              <td className="py-2 text-left">
                <button
                  type="button"
                  onClick={() => serve(meal.id)}
                  className="min-h-11 border-2 border-black bg-white px-4 font-black focus-visible:ring-4 focus-visible:ring-black"
                >
                  صرف حصة
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <footer className="mt-4 border-t-4 border-black pt-3 text-sm font-bold">
        الأدوات البنفسجية للحساسيات فقط · تحقق مزدوج قبل التسليم
      </footer>
    </div>
  );
}
