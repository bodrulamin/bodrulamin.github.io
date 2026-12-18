/**
 * Placeholders for facts only Bodrul can supply.
 *
 * A field that is not known yet holds `todo("what is needed")` instead of an
 * invented value. In development (`npm run dev`) the site shows each one as
 * a yellow "Needs input" box; in the production build it renders nothing, so
 * a placeholder can never reach the live site as if it were real.
 *
 * Find all of them: `grep -rn 'todo(' src/content`
 */

export type Todo = { readonly __todo: string };
export type Maybe<T> = T | Todo;

export function todo(what: string): Todo {
  return { __todo: what };
}

export function isTodo(value: unknown): value is Todo {
  return typeof value === "object" && value !== null && "__todo" in value;
}

export function known<T>(value: Maybe<T> | undefined | null): value is T {
  return value !== undefined && value !== null && !isTodo(value);
}

export const showTodos = process.env.NODE_ENV === "development";
