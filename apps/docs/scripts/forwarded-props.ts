import { type AstNode, exportedBindings, ignoredTraversalKeys, isNode, parseModule } from "./module-imports";

export type ExportedComponent = { name: string; line: number; forwardsProps: boolean };

const typeOnlyKeys = new Set(["typeAnnotation", "typeParameters", "typeArguments", "returnType"]);
const functionExpressionTypes = new Set(["ArrowFunctionExpression", "FunctionExpression"]);

const nodeOf = (value: unknown): AstNode | undefined => (isNode(value) ? value : undefined);
const listOf = (value: unknown): readonly unknown[] => (Array.isArray(value) ? value : []);

function identifierName(value: unknown): string | undefined {
  const node = nodeOf(value);
  return node?.type === "Identifier" && typeof node.name === "string" ? node.name : undefined;
}

/** The binding that still holds the props no destructured key took. */
function remainingPropsBinding(pattern: unknown): string | undefined {
  const node = nodeOf(pattern);
  if (node?.type === "AssignmentPattern") return remainingPropsBinding(node.left);
  if (node?.type !== "ObjectPattern") return identifierName(node);
  const rest = listOf(node.properties)
    .map(nodeOf)
    .find((property) => property?.type === "RestElement");
  return identifierName(rest?.argument);
}

/** `props.size` reads one key, so a member access on the binding is not a use of the whole object. */
function wholeValueChildren(node: AstNode, binding: string): unknown[] {
  if (node.type === "MemberExpression" || node.type === "OptionalMemberExpression") {
    const object = identifierName(node.object) === binding ? [] : [node.object];
    return node.computed === true ? [...object, node.property] : object;
  }
  if (node.type === "ObjectProperty" && node.computed !== true) return [node.value];
  return Object.entries(node).flatMap(([key, child]) => (ignoredTraversalKeys.has(key) || typeOnlyKeys.has(key) ? [] : [child]));
}

function bodyForwards(body: unknown, binding: string): boolean {
  const forwards = (value: unknown): boolean => {
    if (Array.isArray(value)) return value.some(forwards);
    const node = nodeOf(value);
    if (!node) return false;
    if (identifierName(node) === binding) return true;
    if (node.type === "VariableDeclarator" && identifierName(node.init) === binding) {
      const remaining = remainingPropsBinding(node.id);
      return remaining !== undefined && remaining !== binding && bodyForwards(body, remaining);
    }
    return wholeValueChildren(node, binding).some(forwards);
  };
  return forwards(body);
}

function forwardsRemainingProps(component: AstNode): boolean {
  const binding = remainingPropsBinding(listOf(component.params)[0]);
  return binding !== undefined && bodyForwards(component.body, binding);
}

function moduleFunctions(statement: unknown): { name: string; component: AstNode }[] {
  const node = nodeOf(statement);
  if (node?.type === "ExportNamedDeclaration") return moduleFunctions(node.declaration);
  if (node?.type === "FunctionDeclaration") {
    const name = identifierName(node.id);
    return name ? [{ name, component: node }] : [];
  }
  if (node?.type !== "VariableDeclaration") return [];
  return listOf(node.declarations).flatMap((declarator) => {
    const name = identifierName(nodeOf(declarator)?.id);
    const init = nodeOf(nodeOf(declarator)?.init);
    return name && init?.type && functionExpressionTypes.has(init.type) ? [{ name, component: init }] : [];
  });
}

function startLine(node: AstNode): number {
  const line = nodeOf(nodeOf(node.loc)?.start)?.line;
  return typeof line === "number" ? line : 0;
}

export function exportedComponents(filePath: string, source: string): ExportedComponent[] {
  const exported = new Set(exportedBindings(filePath, source).flatMap(({ name, typeOnly }) => (typeOnly ? [] : [name])));
  return parseModule(filePath, source)
    .program.body.flatMap(moduleFunctions)
    .filter(({ name }) => /^[A-Z]/.test(name) && exported.has(name))
    .map(({ name, component }) => ({ name, line: startLine(component), forwardsProps: forwardsRemainingProps(component) }));
}
