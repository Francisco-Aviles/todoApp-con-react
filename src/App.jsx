import "./index.css";
import TodoApp from './Components/TodoApp'
function App() {

  // const titulosApp = {
  //   tituloApp:"Soy el titulo App",
  //   subtituloApp:"Soy el subtituloApp"
  // }
  // {...titulosApp}

  return (
    <section className='contenedorTodoApp'>
      <TodoApp />
    </section>
  );
}
export default App;
