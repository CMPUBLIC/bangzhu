const notes = window.NoteStorage.all();
const list = document.querySelector("#note-list");
const title = document.querySelector("#note-title");
const date = document.querySelector("#note-date");
const editor = document.querySelector("#note-text");
const tagsInput = document.querySelector("#tags-input");
const tags = document.querySelector("#tags");
const sections = document.querySelector("#sections");
const question = document.querySelector("#question");
const answer = document.querySelector("#answer");
const status = document.querySelector("#status");
const actions = [...document.querySelectorAll("button[data-action]")];
let current = notes[0];

function renderList() {
  list.innerHTML = notes.map((note) => `<button class="note-item ${note.id === current.id ? "active" : ""}" data-id="${note.id}"><strong>${escapeHtml(note.title)}</strong><span>${note.tags.map(escapeHtml).join(" · ")}</span>${note.date ? `<small class="note-date">${escapeHtml(note.date)}</small>` : ""}</button>`).join("");
  list.querySelectorAll("[data-id]").forEach((button) => button.addEventListener("click", () => select(button.dataset.id)));
}
function renderTags() {
  tags.innerHTML = current.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
}
function renderSections() {
  sections.innerHTML = current.sections.map((section, index) => `<div class="section-card"><div class="section-label">小节 ${index + 1}</div><p>${escapeHtml(section.text)}</p><div class="section-tag-row"><div class="tags">${section.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div><input data-section-tag="${index}" placeholder="给这个小节添加标签" autocomplete="off"><button class="quiet" data-add-section-tag="${index}">添加</button></div></div>`).join("");
  sections.querySelectorAll("[data-add-section-tag]").forEach((button) => button.addEventListener("click", () => addSectionTag(Number(button.dataset.addSectionTag))));
  sections.querySelectorAll("[data-section-tag]").forEach((input) => input.addEventListener("keydown", (event) => { if (event.key === "Enter") addSectionTag(Number(input.dataset.sectionTag)); }));
}
function select(id) {
  current = notes.find((note) => note.id === id) || notes[0];
  title.value = current.title;
  date.value = current.date || "";
  editor.value = current.text;
  tagsInput.value = "";
  renderList();
  renderTags();
  renderSections();
  answer.textContent = "选择一个动作，帮助会在这里显示结果。";
}
function saveCurrent() {
  current.title = title.value.trim() || "未命名笔记";
  current.date = date.value;
  current.text = editor.value;
  const lines = editor.value.split(/\r?\n/).map((text) => text.trim()).filter(Boolean);
  current.sections = lines.map((text, index) => ({ id: current.sections[index]?.id || `${current.id}-section-${index + 1}`, text, tags: current.sections[index]?.tags || [] }));
  NoteStorage.save(current);
  status.textContent = "已保存在这台电脑上";
  renderList();
  renderSections();
}
function addTag() {
  const tag = tagsInput.value.trim().replace(/^#/, "");
  if (tag && !current.tags.includes(tag)) current.tags.push(tag);
  tagsInput.value = "";
  saveCurrent();
  renderTags();
}
function addSectionTag(index) {
  const input = sections.querySelector(`[data-section-tag="${index}"]`);
  const tag = input.value.trim().replace(/^#/, "");
  if (tag && !current.sections[index].tags.includes(tag)) current.sections[index].tags.push(tag);
  input.value = "";
  saveCurrent();
  renderSections();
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
date.addEventListener("change", saveCurrent);
document.querySelector("#add-tag").addEventListener("click", addTag);
tagsInput.addEventListener("keydown", (event) => { if (event.key === "Enter") addTag(); });
actions.forEach((button) => button.addEventListener("click", () => ask(button.dataset.action)));
select(current.id);
