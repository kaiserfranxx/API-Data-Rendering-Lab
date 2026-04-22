const DataList = ({data}) => {
    return (
        <div>
            {data.map((item) => (
                <div key={item.id} style={{marginBottom: "10px"}}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    );
};
export default DataList;