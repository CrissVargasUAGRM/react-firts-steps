const names = ['Cristhian', 'Daniel', 'Ana', 'Pepe'];

export function MyButton() {
    return (
        <button>
            {names.map(name => name).join(', ')}
        </button>
    );
}