export const quizData = [
  {
    id: 1,
    part: 1,
    type: 'text',
    question: "What are the three fundamental principles of Redux?",
    answer: "A) Single Source of Truth - The state of your whole application is stored in an object tree within a single store\nB) State is Read-Only - The only way to change the state is to emit an action\nC) Changes are Made with Pure Functions - To specify how the state tree is transformed by actions, you write pure reducers",
    explanation: "These three principles make Redux predictable and enable features like time-travel debugging."
  },
  {
    id: 2,
    part: 1,
    type: 'mcq',
    question: "What is the main problem Redux solves in React applications?",
    options: [
      "Component styling",
      "Global state management",
      "API calls",
      "Performance optimization"
    ],
    correctAnswer: 1,
    explanation: "Redux provides a predictable state container for JavaScript apps, solving the problem of managing global state across multiple components."
  },
  {
    id: 3,
    part: 1,
    type: 'mcq',
    question: "In the Redux data flow, what is the correct sequence?",
    options: [
      "View → Action → Reducer → Store → View",
      "Action → Store → Reducer → View → Action", 
      "Store → Action → Reducer → View",
      "View → Store → Action → Reducer"
    ],
    correctAnswer: 0,
    explanation: "The unidirectional data flow is: View dispatches Action → Reducer processes Action → Store updates → View re-renders with new state."
  },
  {
    id: 4,
    part: 1,
    type: 'mcq', 
    question: "Why is immutability important in Redux?",
    options: [
      "It makes code run faster",
      "It enables time-travel debugging and predictable updates", 
      "It reduces bundle size",
      "It's required by React"
    ],
    correctAnswer: 1,
    explanation: "Immutability enables time-travel debugging, makes change detection efficient, and ensures predictable state updates."
  },
  {
    id: 5,
    part: 1,
    type: 'text',
    question: "What is wrong with this reducer code?",
    code: `const todoReducer = (state = [], action) => {
  switch (action.type) {
    case 'ADD_TODO':
      state.push(action.payload);
      return state;
    default:
      return state;
  }
};`,
    answer: "The reducer is MUTATING the state directly with `state.push()`. Reducers must be pure functions and return NEW state objects, not mutate existing state.",
    explanation: "Correct version should use immutable updates: `return [...state, action.payload]`"
  },
  {
    id: 6,
    part: 2,
    type: 'mcq',
    question: "What is the purpose of the `<Provider>` component?",
    options: [
      "To provide CSS styles to components",
      "To make the Redux store available to all components",
      "To handle API requests", 
      "To optimize component performance"
    ],
    correctAnswer: 1,
    explanation: "Provider uses React Context to make the Redux store available to any nested components that need to access the Redux store."
  },
  {
    id: 7,
    part: 2,
    type: 'mcq',
    question: "Which hook would you use to read data from the Redux store?",
    options: [
      "useDispatch",
      "useSelector", 
      "useStore",
      "useReducer"
    ],
    correctAnswer: 1,
    explanation: "useSelector extracts data from the Redux store state. useDispatch is for dispatching actions."
  },
  {
    id: 8,
    part: 2, 
    type: 'text',
    question: "What's the problem with this `useSelector` usage?",
    code: `const userData = useSelector(state => ({
  name: state.user.name,
  email: state.user.email
}));`,
    answer: "It creates a NEW object every time, causing unnecessary re-renders even when the actual data hasn't changed.",
    explanation: "Better approach: Select primitives individually or use memoized selectors with Reselect."
  },
  {
    id: 9,
    part: 2,
    type: 'mcq',
    question: "How do you dispatch actions in a functional component?",
    options: [
      "const dispatch = useDispatch(); dispatch(action)", 
      "this.props.dispatch(action)",
      "store.dispatch(action)",
      "useAction(action)"
    ],
    correctAnswer: 0,
    explanation: "useDispatch hook returns a reference to the dispatch function from the Redux store."
  },
  {
    id: 10,
    part: 2,
    type: 'text',
    question: "What's the difference between `connect()` and hooks?",
    answer: "connect() is a Higher-Order Component that wraps components, while hooks (useSelector, useDispatch) are used inside functional components. Hooks are the modern recommended approach.",
    explanation: "Hooks are simpler, reduce nesting, and are easier to TypeScript. connect() is still used with class components."
  }
  // Add more questions as needed...
];