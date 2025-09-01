import { createSlice, configureStore } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0
  },
  reducers: {
    incremented: state => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value += 1
    },
    decremented: state => {
      state.value -= 1
    } ,
    reset: state =>{
      state.value = 0
    },
    increanentByAmount :(state ,actions)=>{
      state.value = parseInt(state.value) + parseInt(actions.payload)
    }
  }
})

export const { incremented, decremented ,increanentByAmount ,reset} = counterSlice.actions

export default counterSlice.reducer


/*
step
create a store
wrap app component under prvider
create Slice
register reducer in store




*/