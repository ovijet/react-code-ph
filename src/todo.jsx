// export default function ToDo({task,}) {
//   return (
//     <li>{task}</li>

//   )
// }

// export default function ToDo({ task, isDone }) {
//   if (isDone === true) {
//     return <li>done :{task}</li>;
//   } else {
//     return <li>no :{task}</li>;
//   }
// }


// 4. &&
export default function ToDo({task,isDone}){
    return isDone&& <li>done:{task}</li>
}