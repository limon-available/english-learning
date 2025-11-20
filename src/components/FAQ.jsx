 export default function FAQ() {
  const faqs = [
    {
      question: "What is the difference between var, let, and const?",
      answer: `
var → Function scoped, can be re-declared & re-assigned, hoisted (initialized as undefined).
let → Block scoped, cannot be re-declared, can be re-assigned.
const → Block scoped, cannot be re-declared or re-assigned.
      `
    },
    {
      question: "What is the difference between map(), forEach(), and filter()?",
      answer: `
map() → Returns a new array, used for transformation.
forEach() → Does not return anything, just loops.
filter() → Returns a new array with elements that pass a condition.
      `
    },
    {
      question: "Explain arrow functions and how they are different from regular functions.",
      answer: `
Arrow functions have a shorter syntax, do not have their own 'this', no 'arguments' object, and cannot be used as constructors.
Regular functions have their own 'this', have 'arguments', and can be used as constructors.
      `
    },
    {
      question: "How do JavaScript Promises work?",
      answer: `
A Promise has three states: pending, fulfilled, rejected.
Used to handle asynchronous operations using .then(), .catch(), or async/await.
      `
    },
    {
      question: "How do closures work in JavaScript?",
      answer: `
A closure allows an inner function to access variables from an outer function even after the outer function has finished executing.
Used for data privacy and function factories.
      `
    }
  ];

  return (
    <div id="faq" className="max-w-4xl mx-auto py-16">

      <h2 className="text-2xl font-bold text-center mb-6">
        <span className="text-blue-400">Frequently</span> Asked Questions
      </h2>

      <div className="space-y-3">
        {faqs.map((item, i) => (
          <details
            key={i}
            className="bg-gray-200 p-4 rounded-md cursor-pointer shadow-sm mb-2 "
          >
            <summary className="font-semibold">{item.question}</summary>
            <p className="mt-2 text-black-600 whitespace-pre-line">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

    </div>
  );
}
