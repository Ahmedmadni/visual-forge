<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Animation previews use one explicit allowlisted React component per preview key, because every catalog item must remain visually distinct.
- Text-only animation assets use dedicated typographic previews with readable reduced-motion fallbacks, because text must remain legible in every motion setting.
- Template cards use one explicit preview component per template ID, because renamed duplicates are not acceptable in the curated library.
- Curated button assets use one explicit interactive preview component per preview key, so no button is a renamed visual duplicate.
- Arabic typography pairings include real Arabic-capable web fonts, RTL specimens, and zero letter spacing for connected scripts.
- Project recommendations run through an AI Gateway server function against server-owned catalog candidates; validate IDs and kinds before returning results so AI cannot invent library assets.
- PreviewRenderer delegates animation keys to the allowlisted animation previews without the generic component fallback, so gallery and recommendation previews remain consistent.
- Studio documents are deterministic standalone RTL HTML assembled from allowlisted catalog IDs and escaped user text, because composition must work without AI and user content must never inject markup.
- Studio live previews debounce draft changes and update the script-free iframe document in place without forced navigation, because mobile editing must preserve focus and scroll positions.

- New studio entrance motions share keyframes with their explicit catalog previews, so copied prompts and standalone pages reproduce the same effects.
