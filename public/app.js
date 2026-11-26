const notes = window.NoteStorage.all();
const list = document.querySelector("#note-list");
const title = document.querySelector("#note-title");
const editor = document.querySelector("#note-text");
const tagsInput = document.querySelector("#tags-input");
const tags = document.querySelector("#tags");
const question = document.querySelector("#question");
const answer = document.querySelector("#answer");
const status = document.querySelector("#status");
const actions = [...document.querySelectorAll("button[data-action]")];
let current = notes[0];

function renderList() {
  list.innerHTML = notes.map((note) => `<button class="note-item ${note.id === current.id ? "active" : ""}" data-id="${note.id}"><strong>${escapeHtml(note.title)}</strong><span>${note.tags.map(escapeHtml).join(" · ")}</span></button>`).join("");
  list.querySelectorAll("[data-id]").forEach((button) => button.addEventListener("click", () => select(button.dataset.id)));
}
function renderTags() {
  tags.innerHTML = current.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
}
function select(id) {
  current = notes.find((note) => note.id === id) || notes[0];
  title.value = current.title;
  editor.value = current.text;
  tagsInput.value = "";
  renderList();
  renderTags();
  answer.textContent = "选择一个动作，帮助会在这里显示结果。";
}
function saveCurrent() {
  current.title = title.value.trim() || "未命名笔记";
  current.text = editor.value;
  NoteStorage.save(current);
  status.textContent = "已保存在这台电脑上";
  renderList();
}
function addTag() {
  const tag = tagsInput.value.trim().replace(/^#/, "");
  if (tag && !current.tags.includes(tag)) current.tags.push(tag);
  tagsInput.value = "";
  saveCurrent();
  renderTags();
}
async function ask(action) {
  saveCurrent();
  actions.forEach((button) => { button.disabled = true; });
  status.textContent = "Thinking…";
  answer.className = "answer waiting";
  answer.textContent = "Thinking…";
  try {
    const response = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, text: editor.value, question: question.value }) });
    const result = await response.json();
    answer.className = "answer";
    answer.textContent = result.error?.message || result.answer || "没有收到答案。";
    status.textContent = result.error ? "需要再试一次" : "AI 已完成";
  } catch {
    answer.className = "answer";
    answer.textContent = "AI 暂时无法回答，请检查网络后再试。";
    status.textContent = "需要再试一次";
  } finally {
    actions.forEach((button) => { button.disabled = false; });
  }
}
function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character])); }

document.querySelector("#save").addEventListener("click", saveCurrent);
document.querySelector("#add-tag").addEventListener("click", addTag);
tagsInput.addEventListener("keydown", (event) => { if (event.key === "Enter") addTag(); });
actions.forEach((button) => button.addEventListener("click", () => ask(button.dataset.action)));
select(current.id);
