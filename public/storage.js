// All browser saving lives here so it can later be replaced by a database adapter.
(function () {
  const key = "bangzhu.notes.v1";
  const samples = [
    { id: "sample-1", title: "太阳系", text: "太阳是太阳系中心的恒星。\n地球绕太阳运行。\n行星可以分成岩石行星和气态巨行星。", tags: ["科学", "太空"] },
    { id: "sample-2", title: "美国独立宣言", text: "独立宣言在1776年通过。\n它表达了殖民地追求独立的理由。", tags: ["历史"] },
    { id: "sample-3", title: "分数", text: "分数表示整体的一部分。\n分子在上，分母在下。\n比较分数时，可以寻找共同分母。", tags: ["数学"] },
  ];

  function read() {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
  }
  function write(notes) { localStorage.setItem(key, JSON.stringify(notes)); }
  function all() {
    const notes = read();
    if (notes.length) return notes;
    write(samples);
    return samples;
  }
  function save(note) {
    const notes = all();
    const index = notes.findIndex((item) => item.id === note.id);
    if (index >= 0) notes[index] = note; else notes.unshift(note);
    write(notes);
  }
  window.NoteStorage = { all, save };
})();
