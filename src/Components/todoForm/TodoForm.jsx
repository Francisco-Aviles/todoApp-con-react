import { useEffect, useState } from "react";
import styles from "./todoForm.module.css";
import { CirclePlus } from "lucide-react";

function TodoForm({onAgregarNota, notaEditando, onCancelarEdicion}) {
    const [textNota, setTextNota] = useState("");

    useEffect(() => {
        setTextNota(notaEditando ? notaEditando.text : "");
    }, [notaEditando]);

    const handleSubmit = (event) => {
        event.preventDefault();

        if(textNota === "") return
        // const newNota = {
        //     "text": textNota,
        //     "completed": false
        // }

        const esEdicion = Boolean(notaEditando);
        console.log(notaEditando);
        
        const url = esEdicion
            ? `http://localhost:3000/notas/${notaEditando.id}`
            : "http://localhost:3000/notas";
        
            console.log(url);
            
        const body = esEdicion
            ? {...notaEditando, text: textNota}
            : { text: textNota, completed: false};

            console.log(body);
            
        fetch(url, {
            method: esEdicion ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        })
        .then(response => response.json())
        .then(nota => {
            console.log(nota);
            
            onAgregarNota(nota);
            setTextNota("");
        })
        .catch(error => console.log(error));
    };

    const handleChange = (e) => {
        setTextNota(e.target.value);
    };

    return (
        <div className={styles.fromContainer}>
            <h2 className={styles.titulo}>Agregar Nueva Nota</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    id="nota" 
                    name="nota"
                    className={styles.inputNota}
                    value={textNota}
                    onChange={handleChange}
                />
                <button type="submit" className={styles.boton}>
                    {notaEditando ? "" : <CirclePlus size={16} />}
                    {notaEditando ? "Actualizar" : "Crear Nota"}
                </button>
                {
                    notaEditando && (
                    <button type="button" className={styles.boton} onClick={onCancelarEdicion}>
                        Cancelar
                    </button>
                    )
                }
            </form>
        </div>
    );
}

export default TodoForm;