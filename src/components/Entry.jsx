export default function Entry(props){
    return(
        <article>
            <div className="place-img">
                <img src={props.img.src} width = "155px" alt={props.img.alt} />
            </div>
            <div className="info">
                <div className="location-section">
                    <img src="./src/assets/marker.png" alt="" />
                    <h3>{props.country}</h3>
                    <a href={props.googleMapsLink} target = "_blank" >View on Google Maps</a>
                </div>
                <div className="Title"><h1>{props.title}</h1></div>
                
                {/* Date */}
                <div className="date">
                    <h3>{props.date}</h3>
                </div>
                <div>
                    <p className="details">{props.text}</p>
                </div>
            </div>
        </article>
    )
}