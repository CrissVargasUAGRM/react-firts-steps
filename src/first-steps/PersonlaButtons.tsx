const user = {
    name: 'Cristhian',
    lastname: 'Gonzalez',
    age: 30,
    avatar: 'https://i.pravatar.cc/150?img=3'
};

const isLogged = false;

export function ButtonsPersonal() {
    return (
        <>
            <h1>{user.name}</h1>
            <img src={user.avatar} alt={`${user.name} ${user.lastname}`} />
            <h2>{user.lastname}</h2>
            <button>{user.age}</button>
            <div>
                {isLogged ? <button>Logout</button> : <button>Login</button>}
            </div>
        </>
    );
}