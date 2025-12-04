import "./style.css";

//root & els

type CandidateStatus = "new" | "interviewing" | "rejected";
const VALID_CANDIDATE_CHECKBOXES = ["new", "interviewing", "rejected"];
type CardState = "loading" | "rendered" | "error";
type SortMethod = "newest" | "low-to-high" | "high-to-low";
const VALID_SORT_METHODS = ["newest", "low-to-high", "high-to-low"];

interface Candidate {
  id: string;
  name: string;
  role: string;
  status: CandidateStatus;
  desiredWage: number; // Hourly rate
  dateApplied: string; // ISO Date string for easy sorting
}

interface sortMethodEls {
  el: HTMLAnchorElement;
  id: SortMethod;
}

interface CheckboxEls {
  el: HTMLInputElement;
  id: CandidateStatus;
}

interface Els {
  userMenuDropdownToggle: HTMLButtonElement;
  userMenuDropdown: HTMLDivElement;
  sortDropdownMenu: HTMLDivElement;
  sortDropdownToggle: HTMLButtonElement;
  searchInput: HTMLInputElement;
  sortDropdownOptions: Readonly<sortMethodEls>[];
  checkboxEls: Readonly<CheckboxEls>[];
  wageSlider: HTMLInputElement;
}

function initEls(): Readonly<Els> {
  const userMenuDropdownToggle = document.querySelector<HTMLButtonElement>(
    'button[id="user-menu-button"]'
  );
  const userMenuDropdown = document.querySelector<HTMLDivElement>(
    'div[id="user-menu-dropdown"]'
  );
  const sortDropdownToggle = document.querySelector<HTMLButtonElement>(
    'button[id="sort-menu-button"]'
  );
  const sortDropdownMenu = document.querySelector<HTMLDivElement>(
    'div[id="sort-dropdown-menu"]'
  );
  const searchInput = document.querySelector<HTMLInputElement>(
    'input[name="search"]'
  );
  const wageSlider = document.querySelector<HTMLInputElement>(
    'input[id="wage-slider"]'
  );
  if (
    !userMenuDropdownToggle ||
    !userMenuDropdown ||
    !searchInput ||
    !wageSlider ||
    !sortDropdownMenu ||
    !sortDropdownToggle
  )
    throw new Error("Missing Elements!");

  const sortDropdownNodes =
    document.querySelectorAll<HTMLButtonElement>("[data-sort]");
  const sortDropdownOptions = Array.from(sortDropdownNodes).map((el) => {
    const rawMethod = el.getAttribute("id");
    if (!rawMethod) throw new Error("Missing Sort Method");
    if (!VALID_SORT_METHODS.includes(rawMethod)) {
      throw new Error(`Invalid Sort Method ${rawMethod} found`);
    }

    const id = rawMethod as SortMethod;

    return {
      el: el,
      id: id,
    };
  });

  const checkboxElsNodes = document.querySelectorAll<HTMLInputElement>(
    'input[name="candidate-status"]'
  );
  const checkboxEls = Array.from(checkboxElsNodes).map((el) => {
    const rawID = el.value;
    if (!VALID_CANDIDATE_CHECKBOXES.includes(rawID)) {
      throw new Error(`Invalid Checkbox Value ${el} found`);
    }

    const id = rawID as CandidateStatus;

    return {
      el: el,
      id: id,
    };
  });

  return {
    userMenuDropdownToggle,
    userMenuDropdown,
    sortDropdownMenu,
    sortDropdownToggle,
    searchInput,
    sortDropdownOptions,
    checkboxEls,
    wageSlider,
  };
}

const els = initEls();

console.log(els);

//state

interface State {
  cardRenderState: CardState;
  allCandidates: Candidate[];
  searchQuery: string;
  userMenuDropdownIsOpen: boolean;
  activeStatusCheckboxes: CandidateStatus[];
  maxWage: string;
  sortBy: SortMethod;
}

const state: State = {
  cardRenderState: "loading",
  allCandidates: [],
  searchQuery: "",
  userMenuDropdownIsOpen: false,
  activeStatusCheckboxes: [],
  maxWage: "22",
  sortBy: "newest",
};

//utilities & Logic

function updateState(updates: Partial<State>): void {}

//render

function render(): void {}

//wiring & init

function bind(): void {}

function init(): void {
  bind();
}
