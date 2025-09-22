import exampleImage from "../assets/image-example.jpg";
import styles from "../styles/PersonalImageApp.module.css";

export function PersonalImageApp() {
    return (
        <img 
            src={'https://images.unsplash.com/photo-1758380388614-66e9fd1aa159?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'} 
            alt="Imagen de ejemplo" 
            className={styles['image-avatar']}/>
    );
}