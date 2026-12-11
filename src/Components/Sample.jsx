import "./Sample.css";

function Sample(props){
    console.log(props)
    return(
        <>
        <div className="card">
        <div className="cardhead">
        <h1>{props.data.companyName || "Company Name"}</h1>
        <p>{props.data.companySlogan || "Company Slogan"}</p>
        </div>
        <div className="cardbody">
        <h3><b>Name:</b>{props.data.name}</h3>
        <h3><b>Position:</b>{props.data.position}</h3>
        <h3><b>Mobile:</b>{props.data.mobile}</h3>
        <h3><b>Email:</b>{props.data.email}</h3>
        <h3><b>Website:</b>{props.data.website}</h3>
        <h3><b>Address:</b>{props.data.address}</h3>
        </div>
            <div className="cardfooter"></div>
        </div>

        </>
    )
}
export default Sample