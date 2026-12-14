/**
 * The shape a translation must have: the English dictionary with every string leaf widened to
 * `string`. Keys stay exact, so a missing or misspelled key is a type error.
 */
export type Translation<T> = {
  -readonly [K in keyof T]: T[K] extends string ? string : Translation<T[K]>;
};
