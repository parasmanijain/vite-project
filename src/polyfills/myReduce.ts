declare global {
  interface Array<T> {
    myReduce<U>(
      callbackFn: (
        accumulator: U,
        currentValue: T,
        index: number,
        array: T[],
      ) => U,
      initialValue?: U,
    ): U;
  }
}

// TypeScript 6.0 improved function overloads for better type inference
Array.prototype.myReduce = function <T, U>(
  this: T[],
  callbackFn: (accumulator: U, currentValue: T, index: number, array: T[]) => U,
  initialValue?: U,
): U {
  if (this.length === 0 && initialValue === undefined) {
    throw new TypeError("Reduce of empty array with no initial value");
  }

  let acc: U;
  let i = 0;

  if (initialValue !== undefined) {
    acc = initialValue;
  } else {
    // TypeScript 6.0: More precise type assertion with better error handling
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[0] as unknown as U;
    i = 1;
  }

  for (; i < this.length; i++) {
    acc = callbackFn(acc, this[i]!, i, this);
  }

  return acc;
};

export {};
