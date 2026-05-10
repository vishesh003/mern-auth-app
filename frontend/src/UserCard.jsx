function UserCard({name,email,age,onDelete}){
    return(
        <div style={{border:"1px solid gray",padding:"10px",margin:"10px"}}>
            <h2>{name}</h2>
            <p>email:{email}</p>
            <p>Age:{age}</p>
             <button onClick={onDelete} style={{ color: "red" }}>Delete</button>
        </div>
    )
}
export default UserCard;