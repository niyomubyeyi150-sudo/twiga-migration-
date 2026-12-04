
export const initialState = {
  user: {
    id: 1,
    name: "Ritha IRAGENA",
    email: "ritha@twiga.com",
  },

  theme: "light",

  subjects: [
    { id: 1, name: "Mathematics", color: "#D6A756" },
    { id: 2, name: "Biology", color: "#4D9475" },
    { id: 3, name: "Computer Science", color: "#6685C4" },
    { id: 4, name: "English", color: "#B77A9B" },
  ],

  tasks: [
    {
      id: 1,
      title: "Complete algebra exercises",
      subjectId: 1,
      dueDate: "2026-12-04",
      done: false,
      createdAt: "2026-12-01T09:00:00.000Z",
    },
    {
      id: 2,
      title: "Revise the human digestive system",
      subjectId: 2,
      dueDate: "2026-12-05",
      done: false,
      createdAt: "2026-12-01T10:00:00.000Z",
    },
    {
      id: 3,
      title: "Build a React practice project",
      subjectId: 3,
      dueDate: "2026-12-06",
      done: true,
      createdAt: "2026-12-01T11:00:00.000Z",
    },
    {
      id: 4,
      title: "Read chapter three",
      subjectId: 4,
      dueDate: "2026-12-07",
      done: false,
      createdAt: "2026-12-02T08:00:00.000Z",
    },
  ],

  filter: "all",
  search: "",

  timer: {
    running: false,
  },

  sessions: [],
};

export function loadFromStorage() {
  try {
    const savedState = localStorage.getItem("twiga");

    if (savedState) {
      return {
        ...initialState,
        ...JSON.parse(savedState),
      };
    }
  } catch (error) {
    console.error("Unable to load saved Twiga data:", error);
  }

  return initialState;
}
