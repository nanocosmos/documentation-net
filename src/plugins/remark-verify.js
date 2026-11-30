/**
 * Review mode for the docs.
 *
 * Writers mark facts that still need a product decision with an MDX comment:
 *     {/* VERIFY: what to check and why *\/}
 * In a normal (production) build these are plain MDX comments and never reach the HTML.
 * In a review build (DOCS_REVIEW=1 yarn build / yarn start) this plugin turns each one into a
 * visible <Verify> box, so reviewers see the open question right where it applies.
 */
const VERIFY = /^\s*\/\*\s*VERIFY:?\s*([\s\S]*?)\s*\*\/\s*$/;

function walk(node, fn) {
  if (!node || !Array.isArray(node.children)) return;
  node.children = node.children.map((child) => fn(child) || child);
  node.children.forEach((child) => walk(child, fn));
}

module.exports = function remarkVerify(options = {}) {
  const review = options.review ?? process.env.DOCS_REVIEW === '1';
  return (tree) => {
    if (!review) return;
    walk(tree, (node) => {
      if (node.type !== 'mdxFlowExpression' && node.type !== 'mdxTextExpression') return null;
      const m = VERIFY.exec(node.value || '');
      if (!m) return null;
      return {
        type: node.type === 'mdxFlowExpression' ? 'mdxJsxFlowElement' : 'mdxJsxTextElement',
        name: 'Verify',
        attributes: [],
        children: [{type: 'text', value: m[1].replace(/\s+/g, ' ')}],
      };
    });
  };
};
