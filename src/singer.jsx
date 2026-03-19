import "./App.css";
export default function Singer({ singer }) {
  console.log(singer);
  return (
    <div className="Student">
      <h1>name:{singer.name}</h1>
      <p>age:{singer.age} </p>
    </div>
  );
}
