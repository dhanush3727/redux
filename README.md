# Redux
Redux is a JS library for predictable and maintable global state management. It helps you write applications that behave consistently run in different environments and are easy to test.
1. Redux store: Available multiiple redux state data's .
2. Redux slice: The file is control all the state. This has two important thing that is action & reducer. the every state has a slice with action and reducer.
    - Action: It helps to call a reducer function.
    - Reducer: It is a function to update state.

# Redux toolkit:
The Redux toolkit package is intended to be the standard way to write Redux logic. It was originally created to help address three common concerns about redux:
- Configuring a redux store is too complicated.
- I have to add a lot of packages to get redux to do anything usefull.
- Redux requires too much boilerplate code.

# Redux Setup and Structure:
First install the redux and redxu toolkit for react, `@reduxjs/toolkit` `react-redux` these are the two packages.
In this project I created two folders for redux that
- app folder: to handle store
- slices folder: to handle states
src/
|_app/
    |_stroe.ts
|_slices/
    |_userSlice.ts

Inside the `userSlice.ts`:
- First we create a slice with initial state and reducers that we need.
- After export the reducer and overall slice.
Inside the `slices.ts`:
- First configure the store.
- Import the reducer that we used in `userslice.ts` and store.
- Then export that store
After set all these things now it's time to use the redux. 
- Open the component that state we want to use globally.
- There is two hooks that used for get the state and update the state.
    - `useDispatch`: to update the state using the reducers that we create.
    - `useSelector`: to get the state.

# Immutability:
It can be never changed. JavaScript objects and arrays are all mutable by default. If I create an object or array I can change the contents as well. That is called mutating the object or array. In order to update values immutably, your code must make copies of existing objects/arrays and then modify the copies.
Ex: 
```js
const obj = {
    a:{
        // To safely update obj.a.c, we have to copy each piece
        c: 3
    },
    b: 2
}

const obj2 = {
    // Copy obj
    ...obj,
    // overwrite a
    a:{
        // Copy obj.a
        ...obj.a,
        // Overwrite c
        c: 42
    }
}
```

# Terminology:
There are some important Redux terms:
    - Actions
    - Action Creators
    - Reducers
    - Store
    - Dispatch
    - Selectors

1. Actions:
An Action is a plain JS object that has a `type` field. You can think of an action as an event that describes something that happened in the application. The `type` field should be a string that gives this action a descriptive name like `todos/todoAdded`. We usually write that type string like `domain/eventName`. An action object can have other fields with additional information about what happened. By convention we put that information in a field called `payload`.
Ex:
```js
const addTodoAction = {
    type: "todos/todoAdded",
    payload: "Buy milk"
}
```
2. Action Creators:
An Action Creator is a function that creates and returns an object. We typically use these so we don't have to write the action object by hand every time.
Ex:
```js
const addTodo = text => {
    return {
        type: "todos/todoAdded",
        payload: text
    }
}
```
3. Reducers: 
A Reducer is a function that receives the current `state` and an `action` object, decides how to update the state if necessary and returns the new state: 
`(state, action) => newState`. You can think of a reducer as an event listener which handles events based on the received action type.
Reducers must always follow some specific rules:
- They should only calculate the new state value based on the `state` and `action` arguments.
- They are not allowed to modify the existing `state`. Instead they must make immutable updates, by copying the existing `state` and making changes to the copied values.
- They must be pure - they cannot do any asynchronous logic, calculate random values, or cause other side effects.
Ex:
```js
const initialState = { value: 0}

function counterReducer(state = initialState, action){
    // Check to see if the reducer cares about this action
    if(action.type === "counter/increment"){
        // If so, make a copy of state
        return{
            ...state,
            value: state.value + 1
        }
    }
    // otherwise return the existing state unchanged
    return state;
}
```
4. Store:
The current Redux application state lives in an object called the store. The store is created by passing in a reducer and has a method called `getState` that returns the current state value.
Ex:
```js
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer: counterReducer
})

console.log(store.getState()); // {value: 0}
```
5. Dispatch:
The redux store has a method called dispatch. The only way to update the state is to call `store.dispatch` and pass in an action object. The store will run its reducer function and save the new state value inside and we can call `getState()` to retrieve the updated value. You can think of dispatching actions as triggering an event in the application.
Ex:
```js
store.dispatch({
    type: "counter/increment"
})

console.log(store.getState()); // {value: 1}
```
6. Selectors:
Selectors are functions that know how to extract specific pieces of information from a store state value. As an application grows bigger, this can help avoid repeating logic as different parts of the app need to read the same data.
Ex:
```js
const selectCounterValue = state => state.value

const currentValue = selectCounterValue(store.getState())
console.log(currentValue); // 2
```

# Pure Function: 
A Pure function in JavaScript is a function that given the same input will always return the same output and does not produce any observable side effects.
No side effects: A pure function does not modify any external state or interact with the outside world. 
Ex:
```js
function sum(a,b){
    return a + b;
}
console.log(sum(1, 2)); // 3
console.log(sum(1, 2)); // 3
```
Impure Function:
Impure functions, on the other hand, may produce different outputs for the same inputs or cause side effects.
Ex:
```js
let tax = 20;
function calculateGST(price){
    return price * (tax/100) + price;
}
console.log(calculateGST(15)); //Output depends on the value of tax
```
This function is impure because it relies on the external variable `tax` which can change.

# Shallow copy and Deep copy:
1. Shallow copy:
A shallow copy occurs when you copy the reference of an object/array to a new variable. In this process only the top-level properties are copied, while nested objects or arrays still reference the original memory location. This means that if you change the nested properties in one object those changes will reflect in the other because they share the same memory reference.
Ex:
```js
const obj = {
    a:{
        b: 4,
    },
    c: 2
}

const obj2 = { ...obj }
```
In this example we shallow copy the `obj` to `obj2` if we want change the `obj2.a.b = 6` it also change `obj`, This is a shallow copy If we want don't change the original `obj` value then
```js
const obj2 = {
    ...obj,
    a:{
        ...obj.a
    }
}
```
2. Deep copy:
A deep copy on the other hand, creates a completely independent copy of the objects/arrays including all nested objects or arrays. This ensures that changes made to one object do not affect the other. Each object is stored in a separate memory location, making them entirely independent. 
Ex:
```js
const obj = {
    a:{
        c:6
    },
    b: 2
}

const deepCopy = structedClone(obj);
```

# Redux so far:
In this folder I am create a small blog like site that we can post only title, author, time when he posted and reactions it is all work in synchornous. First I created `postSlice.ts` that is contain the post data's and inside this file I create two reducers that addPost and reactionAdded. I write the `addPost` logic here so I don't need to use that in another file. Another reducer is `reactionAdded`, this is help to increase the