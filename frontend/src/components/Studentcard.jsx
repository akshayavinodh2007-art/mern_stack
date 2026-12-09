function Studentcard(props){
    return(
        <div>
            <h2 className="text-lg font-bold">
                
                {props.name}
            </h2>
            <p className="mt-2 text-3xl text-blue-600">
                
                {props.rollno}
            </p>
        </div>
    )
}
export default Studentcard