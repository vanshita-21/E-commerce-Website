type user = {
    id : number;
    name : string;
    email : string;
};

interface UserCaardProps {
    user: user;
}

export default function UserCard({ user } : UserCaardProps) {
    return (
        <div className="border p-4rounded-md shadow-sm">
            <h2 className="font-bold">{user.name}</h2>
            <p>{user.email}</p>
        </div>
    )
}