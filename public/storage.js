// All browser saving lives here so it can later be replaced by a database adapter.
(function () {
  const key = "bangzhu.notes.v1";
  const samples = [
    { id: "sample-1", title: "太阳系", date: "2026-11-20", text: "太阳是太阳系中心的恒星。\n地球绕太阳运行。\n行星可以分成岩石行星和气态巨行星。", tags: ["科学", "太空"], sections: [{ id: "s1", text: "太阳是太阳系中心的恒星。", tags: ["恒星"] }, { id: "s2", text: "地球绕太阳运行。", tags: ["地球"] }, { id: "s3", text: "行星可以分成岩石行星和气态巨行星。", tags: ["行星"] }] },
    { id: "sample-2", title: "美国独立宣言", date: "2026-11-18", text: "独立宣言在1776年通过。\n它表达了殖民地追求独立的理由。", tags: ["历史"], sections: [{ id: "s1", text: "独立宣言在1776年通过。", tags: ["日期"] }, { id: "s2", text: "它表达了殖民地追求独立的理由。", tags: ["原因"] }] },
    { id: "sample-3", title: "分数", date: "2026-11-15", text: "分数表示整体的一部分。\n分子在上，分母在下。\n比较分数时，可以寻找共同分母。", tags: ["数学"], sections: [{ id: "s1", text: "分数表示整体的一部分。", tags: ["定义"] }, { id: "s2", text: "分子在上，分母在下。", tags: ["分子", "分母"] }, { id: "s3", text: "比较分数时，可以寻找共同分母。", tags: ["比较"] }] },
  ];

  function read() {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
  }
  function write(notes) { localStorage.setItem(key, JSON.stringify(notes)); }
  function normalize(note) {
    note.date = /^\d{4}-\d{2}-\d{2}$/.test(note.date || "") ? note.date : "";
    const lines = String(note.text || "").split(/\r?\n/).map((text) => text.trim()).filter(Boolean);
    const oldSections = Array.isArray(note.sections) ? note.sections : [];
    note.sections = lines.map((text, index) => ({
      id: oldSections[index]?.id || `${note.id}-section-${index + 1}`,
      text,
      tags: Array.isArray(oldSections[index]?.tags) ? oldSections[index].tags : [],
    }));
    note.tags = [...new Set([...(note.tags || []), ...note.sections.flatMap((section) => section.tags)])];
    return note;
  }
  function all() {
    const notes = read();
    if (notes.length) {
      const normalized = notes.map(normalize);
      write(normalized);
      return normalized;
    }
    write(samples);
    return samples.map(normalize);
  }
  function save(note) {
    normalize(note);
    const notes = all();
    const index = notes.findIndex((item) => item.id === note.id);
    if (index >= 0) notes[index] = note; else notes.unshift(note);
    write(notes);
  }
  window.NoteStorage = { all, save };
})();
