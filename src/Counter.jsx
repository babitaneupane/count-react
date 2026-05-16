import React from 'react'    //rafce(1-9) code snippet

const Counter = () => {
    const [count, setCount] = React.useState(0);
  return (
    <>
    <div className="bg-slate-800 w-1/2 mx-auto mt-10 py-5 rounded-lg">
        <h1 className="text-3xl font-bold  text-center text-white">
            react state counter: {count}     </h1>
    </div>
  
    <div>
        <button className="py-3 px-3 bg-red-500 rounded-lg mx-auto mt-5 text-center block  font-semibold
          bg-gradient-to-r
          from-indigo-500
          shadow-xl"
        onClick={()=> {
            setCount(count + 1);
            }}
        >increment value</button>

        <button className="py-3 px-3 bg-green-500 rounded-lg mx-auto mt-5 text-center block"
        onClick={()=> {
            setCount(count - 1);
            }}
        >decrease value</button>

        <button className="py-3 px-3 bg-blue-500 rounded-lg mx-auto mt-5 text-center block"
        onClick={()=> {
            setCount(0);
            }}
        >Reset</button>
    </div>
    </>
  )
}

export default Counter;