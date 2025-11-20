export const quizData = [
  {
    id: 1,
    part: 1,
    type: 'mcq',
    question: "What are the three fundamental principles of Redux?",
    options: [
      "Single Source of Truth, State is Read-Only, Changes with Pure Functions",
      "Single Store, Actions Only, Pure Components",
      "Immutable State, Action Creators, Reducer Functions",
      "Global State, Props Drilling, Context API"
    ],
    correctAnswer: 0,
    explanation: "The three principles are: Single Source of Truth, State is Read-Only, and Changes are Made with Pure Functions."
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
    type: 'mcq',
    question: "What is wrong with directly mutating state in a Redux reducer?",
    options: [
      "It's slower than creating new objects",
      "It breaks time-travel debugging and makes state unpredictable",
      "React components won't re-render",
      "It causes memory leaks"
    ],
    correctAnswer: 1,
    explanation: "Direct mutation breaks Redux's predictability and time-travel debugging capabilities."
  },
  {
    id: 6,
    part: 2,
    type: 'mcq',
    question: "What is the purpose of the `<Provider>` component in React-Redux?",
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
    type: 'mcq',
    question: "What's the main performance issue with this useSelector usage: `useSelector(state => ({name: state.user.name, email: state.user.email}))`?",
    options: [
      "It doesn't subscribe to store changes",
      "It creates a new object every time causing unnecessary re-renders",
      "It only works with class components",
      "It requires manual cleanup"
    ],
    correctAnswer: 1,
    explanation: "It creates a NEW object every time, causing unnecessary re-renders even when the actual data hasn't changed."
  },
  {
    id: 9,
    part: 2,
    type: 'mcq',
    question: "How do you dispatch actions in a functional component with React-Redux?",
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
    type: 'mcq',
    question: "What's the main difference between connect() and hooks in React-Redux?",
    options: [
      "connect() is for class components, hooks are for functional components",
      "connect() is faster than hooks",
      "Hooks can only be used with Redux Toolkit",
      "connect() provides better TypeScript support"
    ],
    correctAnswer: 0,
    explanation: "connect() is a Higher-Order Component for class components, while hooks (useSelector, useDispatch) are used inside functional components."
  },
  {
    id: 11,
    part: 3,
    type: 'mcq',
    question: "What problem does Redux Thunk solve?",
    options: [
      "State normalization", 
      "Synchronous action dispatching",
      "Asynchronous operations in Redux", 
      "Component re-rendering"
    ],
    correctAnswer: 2,
    explanation: "Thunk middleware allows you to write action creators that return functions instead of actions, enabling async operations."
  },
  {
    id: 12,
    part: 3,
    type: 'mcq',
    question: "What does a thunk action creator return?",
    options: [
      "A plain object",
      "A function", 
      "A promise",
      "A component"
    ],
    correctAnswer: 1,
    explanation: "Thunk action creators return functions that receive dispatch and getState as arguments."
  },
  {
    id: 13,
    part: 3,
    type: 'mcq',
    question: "What arguments does a thunk function receive?",
    options: [
      "state and action",
      "dispatch and getState", 
      "props and context", 
      "previousState and nextState"
    ],
    correctAnswer: 1,
    explanation: "The thunk function receives dispatch (to dispatch other actions) and getState (to access current state)."
  },
  {
    id: 14,
    part: 3,
    type: 'mcq',
    question: "What is the main advantage of using createAsyncThunk over manual thunks?",
    options: [
      "It automatically generates loading states",
      "It works without middleware",
      "It's faster than regular thunks",
      "It doesn't require error handling"
    ],
    correctAnswer: 0,
    explanation: "createAsyncThunk automatically generates pending/fulfilled/rejected action types and handles loading states."
  },
  {
    id: 15,
    part: 3,
    type: 'mcq',
    question: "What are the three action types automatically created by createAsyncThunk?",
    options: [
      "start, success, error",
      "loading, loaded, failed", 
      "pending, fulfilled, rejected",
      "begin, complete, error"
    ],
    correctAnswer: 2,
    explanation: "createAsyncThunk automatically generates pending, fulfilled, and rejected action types."
  },
  {
    id: 16,
    part: 4,
    type: 'mcq',
    question: "What is the main advantage of Redux Toolkit over classic Redux?",
    options: [
      "It requires less boilerplate code",
      "It has built-in routing",
      "It automatically optimizes performance",
      "It works without React"
    ],
    correctAnswer: 0,
    explanation: "RTK significantly reduces boilerplate and includes good defaults like Immer for immutable updates."
  },
  {
    id: 17,
    part: 4,
    type: 'mcq',
    question: "What does createSlice automatically generate?",
    options: [
      "Action creators and reducers", 
      "API endpoints",
      "React components",
      "CSS styles"
    ],
    correctAnswer: 0,
    explanation: "createSlice automatically generates action creators and action types based on the reducer functions you provide."
  },
  {
    id: 18,
    part: 4,
    type: 'mcq',
    question: "How does RTK handle immutability in reducers?",
    options: [
      "You must manually create new objects",
      "It uses Immer internally", 
      "It doesn't care about immutability", 
      "It uses special immutable data structures"
    ],
    correctAnswer: 1,
    explanation: "RTK uses Immer under the hood, so you can write 'mutating' logic that actually creates immutable updates."
  },
  {
    id: 19,
    part: 4,
    type: 'mcq',
    question: "What's the difference between reducers and extraReducers in createSlice?",
    options: [
      "reducers are sync, extraReducers are async",
      "reducers generate action creators, extraReducers don't",
      "reducers are for API calls, extraReducers for local state",
      "There is no difference"
    ],
    correctAnswer: 1,
    explanation: "reducers auto-generate action creators, extraReducers are for handling external actions like async thunks."
  },
  {
    id: 20,
    part: 4,
    type: 'mcq',
    question: "What does configureStore include by default?",
    options: [
      "Redux Thunk and DevTools",
      "React Router",
      "CSS preprocessor",
      "Testing utilities"
    ],
    correctAnswer: 0,
    explanation: "configureStore includes Redux Thunk middleware and Redux DevTools by default."
  },
  {
    id: 21,
    part: 5,
    type: 'mcq', 
    question: "What is the main purpose of createEntityAdapter?",
    options: [
      "To create React components",
      "To manage normalized state with CRUD operations",
      "To handle API authentication",
      "To optimize bundle size"
    ],
    correctAnswer: 1,
    explanation: "It provides prebuilt reducers and selectors for managing normalized state of items with IDs."
  },
  {
    id: 22,
    part: 5,
    type: 'mcq',
    question: "What is the main benefit of using selectors in Redux?",
    options: [
      "They automatically optimize re-renders",
      "They encapsulate state structure and enable memoization",
      "They replace the need for reducers",
      "They handle async operations"
    ],
    correctAnswer: 1,
    explanation: "Selectors encapsulate state structure and can be memoized to prevent unnecessary re-renders."
  },
  {
    id: 23,
    part: 5,
    type: 'mcq',
    question: "What is middleware in Redux primarily used for?",
    options: [
      "Styling components",
      "Handling side effects between dispatch and reducer",
      "Replacing React state",
      "Optimizing images"
    ],
    correctAnswer: 1,
    explanation: "Middleware provides a third-party extension point between dispatching an action and the moment it reaches the reducer."
  },
  {
    id: 24,
    part: 5,
    type: 'mcq',
    question: "When should you prefer RTK Query over createAsyncThunk?",
    options: [
      "For simple local state",
      "For data fetching and caching",
      "For form handling",
      "For animation logic"
    ],
    correctAnswer: 1,
    explanation: "RTK Query is specialized for APIs with built-in caching, polling, and invalidation."
  },
  {
    id: 25,
    part: 5,
    type: 'mcq',
    question: "What is the main benefit of normalized state?",
    options: [
      "It makes components render faster",
      "It prevents data duplication and ensures consistent updates",
      "It reduces bundle size",
      "It automatically handles errors"
    ],
    correctAnswer: 1,
    explanation: "Normalized state prevents data inconsistency and makes updates more efficient."
  },
  {
    id: 26,
    part: 6,
    type: 'mcq',
    question: "What's wrong with directly importing store in components?",
    options: [
      "It causes memory leaks",
      "It breaks the Provider pattern and makes testing harder",
      "It's slower than using hooks",
      "It only works with class components"
    ],
    correctAnswer: 1,
    explanation: "Direct store import breaks React-Redux integration and makes components harder to test."
  },
  {
    id: 27,
    part: 6,
    type: 'mcq',
    question: "What is the main advantage of createSlice over manual action/reducer setup?",
    options: [
      "It automatically handles errors",
      "It reduces boilerplate significantly",
      "It makes components render faster",
      "It provides built-in authentication"
    ],
    correctAnswer: 1,
    explanation: "createSlice eliminates the need for action type constants and manual action creators."
  },
  {
    id: 28,
    part: 6,
    type: 'mcq',
    question: "In a thunk, when would you use getState()?",
    options: [
      "To modify the current state",
      "To access current state before making decisions",
      "To reset the state to initial values",
      "To subscribe to state changes"
    ],
    correctAnswer: 1,
    explanation: "getState() allows you to access current state for conditional logic in thunks."
  },
  {
    id: 29,
    part: 6,
    type: 'mcq',
    question: "What is the main purpose of normalized state structure?",
    options: [
      "To make API calls faster",
      "To store data in flat collections by ID for consistency",
      "To automatically update React components",
      "To reduce JavaScript bundle size"
    ],
    correctAnswer: 1,
    explanation: "Normalized state stores entities by ID to prevent duplication and ensure consistent updates."
  },
  {
    id: 30,
    part: 6,
    type: 'mcq',
    question: "What does the extraReducers builder pattern provide?",
    options: [
      "A way to handle actions from async thunks and other slices",
      "Automatic performance optimization",
      "Built-in error boundaries",
      "CSS-in-JS styling"
    ],
    correctAnswer: 0,
    explanation: "extraReducers with builder pattern handles actions defined outside the current slice."
  },
  {
    id: 31,
    part: 7,
    type: 'mcq',
    question: "What's the recommended way to handle authentication in Redux?",
    options: [
      "Store JWT in component state",
      "Use a dedicated auth slice with token persistence",
      "Use localStorage directly without Redux",
      "Store credentials in action creators"
    ],
    correctAnswer: 1,
    explanation: "A dedicated auth slice with localStorage persistence provides a robust authentication solution."
  },
  {
    id: 32,
    part: 7,
    type: 'mcq',
    question: "What is a good strategy for global API error handling?",
    options: [
      "Try/catch in every component",
      "Error handling middleware that dispatches notifications",
      "Ignore errors and retry automatically",
      "Use console.error in actions"
    ],
    correctAnswer: 1,
    explanation: "Middleware can catch API errors globally and dispatch appropriate actions for notifications."
  },
  {
    id: 33,
    part: 7,
    type: 'mcq',
    question: "What's the most effective way to optimize Redux performance?",
    options: [
      "Use smaller action names",
      "Use memoized selectors and normalized state",
      "Avoid using hooks",
      "Use class components instead of functional"
    ],
    correctAnswer: 1,
    explanation: "Memoized selectors and normalized state prevent unnecessary re-renders and calculations."
  },
  {
    id: 34,
    part: 7,
    type: 'mcq',
    question: "When should form state be in Redux vs local state?",
    options: [
      "Always use Redux for forms",
      "Use Redux for forms that need persistence or sharing",
      "Always use local state for forms",
      "Use Redux only for login forms"
    ],
    correctAnswer: 1,
    explanation: "Use Redux for forms that need persistence or sharing between components."
  },
  {
    id: 35,
    part: 7,
    type: 'mcq',
    question: "What is the most important tool for debugging Redux?",
    options: [
      "React DevTools",
      "Redux DevTools with time-travel debugging",
      "console.log statements",
      "Browser Network tab"
    ],
    correctAnswer: 1,
    explanation: "Redux DevTools provides time-travel debugging and action history inspection."
  },
  {
    id: 36,
    part: 7,
    type: 'mcq',
    question: "What should a well-structured Redux store for an e-commerce app include?",
    options: [
      "A single giant reducer for everything",
      "Multiple slices: auth, products, cart, orders, ui",
      "Only product data in Redux",
      "Store everything in localStorage instead"
    ],
    correctAnswer: 1,
    explanation: "Multiple focused slices provide better organization and separation of concerns."
  }
];