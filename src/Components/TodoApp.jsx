import styles from "./todoApp.module.css";
import { useEffect, useState } from "react";
import TodoForm from "./todoForm/TodoForm";
import { Pencil, Trash } from 'lucide-react';

function TodoApp() {
    const [notas, setNotas] = useState([]);
    const [notaEditando, setNotaEditando] = useState(null);

    useEffect(() => {
        const fetchData = async() => {
            try {
                const response = await fetch("http://localhost:3000/notas");

                if(!response.ok){
                    throw new Error(`Error http: ${response.status}`);
                }

                const data = await response.json();

                console.log(data);

                setNotas(data);
                
            } catch (error) {
                console.log(error)
            }
        };
        fetchData();

    }, []);

    const agregarNota = (nuevaNota) => {    
        setNotas([...notas, nuevaNota]);
    };

    const eliminarNota = (id) => {
        setNotas(notas.filter(nota => nota.id !== id));
        
        fetch(`http://localhost:3000/notas/${id}`, {
            method: "DELETE"
        })
        .then(
            response => {
                if(!response.ok){
                    throw new Error(`Error la eliminar la nota: ${response.status}`);
                }

                console.log("Nota eliminada correctamente");
            }
            
        )
        .catch(error => console.log(error));
    };

    const editarNota = (id) => {
        fetch(`http://localhost:3000/notas/${id}`)
        .then(response => response.json())
        .then(nota => setNotaEditando(nota))
        .catch(error => console.log(error));
        // console.log(id);
        
        // fetch(`http://localhost:3000/notas/${id}`, {
        //     method: "GET"
        // })
        // .then((response) => {
        //     if(!response.ok){
        //         throw new Error(`Error al editar la nota: ${response.status}`);
        //     }

        //     return response.json()
        // })
        // .then((nota) => {
        //     console.log(nota.text);
            
        //     setNotaEditada(nota.text);
        //     console.log(notaEditada);
            
        // })
        // .catch(error => console.log(error));
    };

    const guardarNota = (nota) => {
        if(notaEditando){
            setNotas(notas.map(n => n.id === nota.id ? nota : n));
        }else{
            setNotas([...notas, nota]);
        }
        setNotaEditando(null);
    };

    const completarNota = async (notaId) => {
        console.log(notas);
        
        const nota = notas.find((nota) => nota.id === notaId);
        console.log(nota);
        
        // const body = nota.completed ? {...nota, completed: false} : {...nota, completed: true}; 
        // console.log(body);
        try {
            const response = await fetch(`http://localhost:3000/notas/${nota.id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({completed: !nota.completed})
            });

            if(!response.ok){
                throw new Error(`Error al marcar la nota ${response.status}`)
            }
            const notaMarcada = await response.json();
            console.log(notaMarcada);

            setNotas(notas.map(nota => nota.id === notaId ? notaMarcada : nota))            
        } catch (error) {
            console.log(error)
        }        
    };
    
    return (
        <>
            <h1 className={styles.titulo}>Notas</h1>
            <TodoForm 
                onAgregarNota={guardarNota}
                notaEditando={notaEditando}
                onCancelarEdicion={() => setNotaEditando(null)}
            />
            <ul className={styles.lista_nota}>
                {notas.map((nota) => 
                <li key={nota.id} className={styles.note_item}>
                    <span>
                        {nota.text} {nota.completed ? "✅" : "❌"}
                    </span>
                    <div className={styles.acciones}>
                        <button onClick={() => completarNota(nota.id)}>
                            {nota.completed ? "Desmarcar" : "Completar"}
                        </button>
                        <Pencil onClick={() => editarNota(nota.id)} size={16} />
                        <Trash onClick={() => eliminarNota(nota.id)} size={16} />
                    </div>
                </li>)}
            </ul>
        </>
    );
}
export default TodoApp;