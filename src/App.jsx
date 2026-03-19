import "./App.css";
import ToDo from "./todo";

function App() {
  return (
    <>
  <h1>react js</h1>
    <ToDo task='js coding' isDone={true}></ToDo>
    <ToDo task='react js' isDone=''></ToDo>
    <ToDo task='take a shawer' isDone=''></ToDo>
      
      {/* <Student name="payel" dept="js"></Student>
      <Student name="ovi" dept="css"></Student>
      <Ovi></Ovi>
      <Nam name='math' clg="bangla"></Nam> */}
    </>
  );
}

function Student(love) {
  // console.log(love);
  return (
    <div className="Student">
      <h1>name:{love.name}</h1>
      <p>Dept:{love.dept}</p>
    </div>
  );
}

// let { name, hi } = { name: "bangla", clg: "js" };
function Nam({name, clg}) {
  // console.log(Nam);
  return (
    <div className="Student">
      <h2>subject:{name}</h2>
      <h2>collage:{clg}</h2>
    </div>
  );
}

function Ovi(jan) {
  console.log(jan);
  let age = 24;
  let name = "halder";
  let love = "payel";

  let payel = {
    color: "red",
    textAlign: "right",
  };
  return (
    <>
      <div style={payel}>
        <h1>
          ovijit {name} {age}
        </h1>
        <h1>{love}</h1>
      </div>
    </>
  );
}

export default App;
