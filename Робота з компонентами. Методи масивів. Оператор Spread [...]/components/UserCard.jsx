function UserCard(props)
{
    return (
        <div className="profile-card">
            <div className="card-avatar">
                <div className="img-container">
                    <img src={props.avatar} alt="Gallery" />
                </div>
            </div>
            <div className="card-info text">{props.name}</div>
            <div className="card-info">{props.age}</div>
        </div>
    );
}

export default UserCard;