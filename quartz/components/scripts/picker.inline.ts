// The journey on the ML Algorithm Picker page: pick a task, then your data, and get a tree of methods from simple to
// hard. Everything it shows is written in that page, as plain lists. The note at the top of the page explains them.

type Entry = { name: string; text: string; note: Node[]; link: HTMLAnchorElement | null }
type Problem = Entry & { id: string; methods: string[][] }
type Task = Entry & { id: string; problems: Problem[] }

const EVERYTHING = "everything"

// On Back, Quartz loads the whole page again. Between two steps of the journey there's no need for that, so this listens
// first: it's here from the start, and Quartz's own script comes later.
let journey: { page: string; move: () => void } | undefined
let cameBack = false
window.addEventListener("popstate", (event) => {
  cameBack = location.pathname !== journey?.page
  if (cameBack) return
  event.stopImmediatePropagation()
  journey!.move()
})

// The same names as Quartz gives to headings, so [[ML Algorithm Picker#Predict a number tables]] opens that tree.
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")

function make(tag: string, className = "", ...children: (Node | string)[]) {
  const element = document.createElement(tag)
  if (className) element.className = className
  element.append(...children)
  return element
}

// A link to another step of the journey. It has a real address, so it also opens in a new tab.
function goTo(id: string, className: string, ...children: (Node | string)[]) {
  const link = make("a", className, ...children) as HTMLAnchorElement
  link.href = id ? `#${id}` : location.pathname
  link.dataset.step = id
  return link
}

function title(...children: (Node | string)[]) {
  const heading = make("h2", "", ...children)
  heading.tabIndex = -1
  return heading
}

// Reads "- **Name** some words _a note_", with or without a list under it.
function read(item: Element): Entry {
  const words = [...item.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE)
  return {
    name: item.querySelector(":scope > strong")?.textContent?.trim() ?? "",
    text: words
      .map((node) => node.textContent)
      .join("")
      .trim(),
    note: [...(item.querySelector(":scope > em")?.childNodes ?? [])],
    link: item.querySelector<HTMLAnchorElement>(":scope > strong > a"),
  }
}

function readPage(source: Element) {
  const items = (name: string) => {
    const lists = [...source.querySelectorAll(":scope > ul, :scope > ol")]
    const list = lists.find((list) => list.previousElementSibling?.textContent?.trim() === name)
    return [...(list?.children ?? [])]
  }
  const byName = (name: string) =>
    new Map(items(name).map((item) => [read(item).name, read(item)] as const))

  const tasks = items("Tasks").map((item): Task => {
    const task = read(item)
    const problems = [...item.querySelectorAll(":scope > ul > li")].map((row): Problem => {
      const problem = read(row)
      const steps = [...row.querySelectorAll(":scope > ol > li")]
      const methods = steps.map((step) => step.textContent!.split(",").map((name) => name.trim()))
      return { ...problem, id: slug(`${task.name} ${problem.name}`), methods }
    })
    return { ...task, id: slug(task.name), problems }
  })

  return {
    tasks,
    steps: items("Steps").map(read),
    advice: items("How to use it").map((item) => [...item.childNodes]),
    data: byName("Data"),
    methods: byName("Methods"),
  }
}

function setup() {
  const box = document.getElementById("picker")
  const source = document.querySelector(".picker-source")
  if (!box || !source) return
  const { tasks, steps, advice, data, methods } = readPage(source)

  // ---- the pieces. Links are moved out of the lists and not copied, so they keep Quartz's preview of the page.

  function nameOf(name: string): Element {
    const method = methods.get(name)
    if (!method) console.warn(`ML Algorithm Picker: "${name}" is not in the list of methods`)
    const label = method?.link ?? make("span", "", name)
    label.classList.add("method")
    return label
  }

  const withWords = (name: string) =>
    make("li", "", nameOf(name), " ", methods.get(name)?.text ?? "")

  function progress(task?: Task, problem?: Problem) {
    const now = problem ? 2 : task ? 1 : 0
    const stops = [task?.name ?? "Your task", problem?.name ?? "Your data", "What to try"]
    const back = ["", task?.id ?? ""]
    return make(
      "ol",
      "picker-progress",
      ...stops.map((name, stop) => {
        const item = make(
          "li",
          "",
          stop < now ? goTo(back[stop], "", name) : make("span", "", name),
        )
        if (stop < now) item.className = "done"
        if (stop === now) item.setAttribute("aria-current", "step")
        return item
      }),
    )
  }

  // ---- the journey

  const chooseTask = () => [
    progress(),
    title("What should your AI do?"),
    make(
      "div",
      "picker-choices",
      ...tasks.map((task) =>
        goTo(task.id, "", make("strong", "", task.name), make("span", "", task.text)),
      ),
      goTo(
        EVERYTHING,
        "all",
        make("strong", "", "Explore everything myself"),
        make("span", "", `All ${tasks.length} tasks and ${methods.size} methods on one page`),
      ),
    ),
  ]

  const chooseData = (task: Task) => [
    progress(task),
    title("What does your data look like?"),
    make(
      "div",
      "picker-choices",
      ...task.problems.map((problem) =>
        goTo(
          problem.id,
          "",
          make("strong", "", problem.name),
          make("span", "", data.get(problem.name)?.text ?? ""),
          make("em", "", problem.text),
        ),
      ),
    ),
  ]

  const showTree = (task: Task, problem: Problem) => [
    progress(task, problem),
    title(problem.text),
    make("p", "picker-books", "In the books: ", ...task.note, "."),
    make("p", "", ...(advice[0] ?? [])),
    make(
      "ol",
      "picker-tree",
      ...(problem.note.length
        ? [make("li", "tip", make("h3", "", "Before you start"), make("p", "", ...problem.note))]
        : []),
      ...problem.methods.map((names, step) =>
        make(
          "li",
          `step-${step + 1}`,
          make("h3", "", steps[step].name, " ", make("small", "", steps[step].text)),
          make("ul", "", ...names.map(withWords)),
        ),
      ),
    ),
    make("p", "", ...(advice[1] ?? [])),
    make(
      "p",
      "picker-next",
      goTo("", "", "Start over"),
      goTo(EVERYTHING, "", "Explore everything myself"),
    ),
  ]

  // ---- the whole thing at once

  function everything() {
    const problems = tasks.flatMap((task) => task.problems).length
    const head = ["Your data", ...steps.map((step) => step.name)]
    const table = make(
      "table",
      "picker-map",
      make("thead", "", make("tr", "", ...head.map((name) => make("th", "", name)))),
      ...tasks.map((task) => {
        const name = make("th", "", make("strong", "", task.name), " ", ...task.note) as any
        name.colSpan = head.length
        const rows = task.problems.map((problem) =>
          make(
            "tr",
            "",
            make("th", "", goTo(problem.id, "", problem.name)),
            ...steps.map((step, index) => {
              const names = problem.methods[index] ?? []
              const cell = make("td", "", ...names.map((name) => nameOf(name).cloneNode(true)))
              cell.dataset.step = step.name
              return cell
            }),
          ),
        )
        return make("tbody", "", make("tr", "task", name), ...rows)
      }),
    )
    return [
      title("Everything"),
      make(
        "p",
        "",
        `${tasks.length} tasks, ${problems} kinds of problems and ${methods.size} methods. And these are only the usual ones.`,
      ),
      make("p", "picker-next", goTo("", "", "Too much? Take me through it step by step")),
      table,
      make("h2", "", "What are all these?"),
      make(
        "ul",
        "picker-methods",
        ...[...methods.keys()].sort((a, b) => a.localeCompare(b)).map(withWords),
      ),
    ]
  }

  // ---- which of them to show: the part of the address after the #

  const views = new Map<string, () => Node[]>([[EVERYTHING, everything]])
  for (const task of tasks) {
    views.set(task.id, () => chooseData(task))
    for (const problem of task.problems) views.set(problem.id, () => showTree(task, problem))
  }

  function show() {
    const view = views.get(decodeURIComponent(location.hash.slice(1))) ?? chooseTask
    box!.replaceChildren(...view())
  }

  function toTheTop() {
    if (box!.getBoundingClientRect().top < 0) box!.scrollIntoView()
  }

  function move() {
    show()
    toTheTop()
    box!.querySelector("h2")?.focus({ preventScroll: true })
  }

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-step]")
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    event.stopPropagation()
    history.pushState({}, "", link.href)
    move()
  }

  box.addEventListener("click", onClick)
  journey = { page: location.pathname, move }
  window.addCleanup(() => {
    box.removeEventListener("click", onClick)
    journey = undefined
  })
  show()
  // A link from another page opens a tree at its top. Back from a method leaves you where you were in the tree.
  if (location.hash && !cameBack) toTheTop()
}

document.addEventListener("nav", () => {
  setup()
  cameBack = false
})
