import { DebouncedInput } from "./components/DebouncedInput";
import { ThrottledResize } from "./components/ThrottledResize";
import "./polyfills/myReduce";

// TypeScript 6.0: Enhanced component typing with better return type annotation
export const App = (): React.ReactElement => {
  // TypeScript 6.0: Enhanced type inference for array methods
  console.log(
    "myReduce sum",
    [1, 2, 3, 4, 5].myReduce<number>((acc, curr) => acc + curr, 0)
  );
  console.log(
    "myReduce product",
    [1, 2, 3, 4, 5].myReduce<number>((acc, curr) => acc * curr, 1)
  );

  return (
    <div>
      <h1>TypeScript 6.0 Migration Demo</h1>
      <h2>Debounced Input Example</h2>
      <DebouncedInput />
      <h2>Throttled Resize Example</h2>
      <ThrottledResize />
    </div>
  );
};

// // Using in Js
// function debounce(fn, wait) {
//   let timeout = null;
//   return function (...args) {
//     if (timeout) {
//       clearTimeout(timeout);
//     }
//     timemout = setTimeout(() => fn.apply(this, args), wait);
//   };
// }
