import { isTodo, showTodos, type Maybe } from "@/lib/todo";

/** Yellow "Needs input" box, visible in `npm run dev` only. */
export function TodoBox({ what, inline = false }: { what: string; inline?: boolean }) {
  if (!showTodos) return null;
  const Tag = inline ? "span" : "div";
  return (
    <Tag
      className={`${inline ? "inline-block" : "block"} rounded border border-dashed border-todo-line bg-todo px-2 py-1 font-sans text-sm text-ink`}
    >
      <strong className="font-semibold">Needs input:</strong> {what}
    </Tag>
  );
}

/** Renders a known value with `render`, or a TodoBox for a placeholder. */
export function Known<T>({
  value,
  render,
  inline = false,
}: {
  value: Maybe<T> | null | undefined;
  render: (v: T) => React.ReactNode;
  inline?: boolean;
}) {
  if (value === null || value === undefined) return null;
  if (isTodo(value)) return <TodoBox what={value.__todo} inline={inline} />;
  return <>{render(value)}</>;
}
