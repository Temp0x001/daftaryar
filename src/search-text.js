import { fromHtml } from 'hast-util-from-html'

const omittedElements = new Set(['pre', 'script', 'style', 'textarea'])

function collectText(node, parts) {
  if (node.type === 'text') {
    parts.push(node.value)
    return
  }
  if (omittedElements.has(node.tagName) || node.properties?.hidden) return
  for (const child of node.children ?? []) collectText(child, parts)
}

export async function searchText(post, category) {
  const { title, status, tasks = [] } = post.frontmatter
  const parts = [title, status, category, ...tasks]
  collectText(fromHtml(await post.compiledContent(), { fragment: true }), parts)
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}
